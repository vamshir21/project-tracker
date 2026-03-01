import React, { useState, useEffect } from 'react'
import { Routes, Route, useNavigate, useLocation } from 'react-router-dom'

// Layouts & Pages
import MainLayout from './layouts/MainLayout'
import Sidebar from './components/Layout/Sidebar'
import Home from './pages/Home'
import ProjectBoard from './pages/ProjectBoard'

// Modals
import ProjectModal from './components/Modals/ProjectModal'
import EditTaskModal from './components/Modals/EditTaskModal'

// API
import { fetchProjects, createProject, deleteProject, fetchProjectById } from './api/projects'
import { fetchTasks, createTask, updateTaskStatus, deleteTask } from './api/tasks'
import { fetchAISuggestions } from './api/ai'

export default function App() {
  const navigate = useNavigate()
  const location = useLocation()

  // App State
  const [isDarkMode, setIsDarkMode] = useState(true)
  const [projects, setProjects] = useState([])
  const [activeProjectId, setActiveProjectId] = useState(null)
  const [activeProjectObj, setActiveProjectObj] = useState(null)

  // Board State
  const [tasks, setTasks] = useState([])
  const [searchQuery, setSearchQuery] = useState('')
  const [isGenerating, setIsGenerating] = useState(false)

  // Modals Data
  const [isProjectModalOpen, setIsProjectModalOpen] = useState(false)
  const [modalProjName, setModalProjName] = useState('')
  const [modalProjDesc, setModalProjDesc] = useState('')

  const [editingTask, setEditingTask] = useState(null)
  const [editTaskTitle, setEditTaskTitle] = useState('')
  const [editTaskDesc, setEditTaskDesc] = useState('')

  useEffect(() => {
    loadProjects()
  }, [])

  // When URL changes, update the ActiveProject logic
  useEffect(() => {
    const match = location.pathname.match(/^\/project\/(\d+)$/)
    if (match) {
      const pId = parseInt(match[1])
      if (activeProjectId !== pId) {
        setActiveProjectId(pId)
        loadTasks(pId)
        loadProjectDetails(pId)
      }
    } else {
      setActiveProjectId(null)
      setActiveProjectObj(null)
      setTasks([])
    }
  }, [location.pathname, activeProjectId])

  const loadProjects = async () => {
    try {
      const data = await fetchProjects()
      setProjects(data)
    } catch (err) {
      console.error("Failed to load projects", err)
    }
  }

  const loadProjectDetails = async (projectId) => {
    try {
      const data = await fetchProjectById(projectId)
      setActiveProjectObj(data)
    } catch (err) {
      console.error("Failed to load project details", err)
    }
  }

  const loadTasks = async (projectId) => {
    try {
      const data = await fetchTasks(projectId)
      setTasks(data)
    } catch (err) {
      console.error("Failed to load tasks", err)
    }
  }

  /* --- API Handlers --- */

  const handleCreateProjectSubmit = async (e) => {
    e.preventDefault()
    if (!modalProjName) return
    try {
      const newProj = await createProject({ name: modalProjName, description: modalProjDesc })
      setProjects([...projects, newProj])
      setIsProjectModalOpen(false)
      setModalProjName('')
      setModalProjDesc('')
      navigate(`/project/${newProj.id}`)
    } catch (err) {
      console.error("Failed to create project", err)
    }
  }

  const handleDeleteProject = async (projectId, e) => {
    e.preventDefault()
    e.stopPropagation()
    if (!window.confirm("Are you sure you want to delete this project?")) return

    try {
      await deleteProject(projectId)
      const remaining = projects.filter(p => p.id !== projectId)
      setProjects(remaining)

      if (activeProjectId === projectId) {
        if (remaining.length > 0) {
          navigate(`/project/${remaining[0].id}`)
        } else {
          navigate('/')
        }
      }
    } catch (err) {
      console.error("Failed to delete project", err)
      // Frontend fallback if API isn't implemented for actual delete
      const remaining = projects.filter(p => p.id !== projectId)
      setProjects(remaining)
      if (activeProjectId === projectId) {
        if (remaining.length > 0) {
          navigate(`/project/${remaining[0].id}`)
        } else {
          navigate('/')
        }
      }
    }
  }

  const handleCreateTaskReq = async (projectId, taskData) => {
    try {
      const newTask = await createTask(projectId, taskData)
      setTasks([...tasks, newTask])
      await loadProjectDetails(projectId) // Recalculate progress safely
      return true
    } catch (err) {
      console.error("Failed to create task", err)
      return false
    }
  }

  const handleStatusChange = async (taskId, currentStatus, newStatus) => {
    if (!newStatus) return
    setTasks(tasks.map(t => t.id === taskId ? { ...t, status: newStatus } : t))
    try {
      await updateTaskStatus(taskId, newStatus)
      if (activeProjectId) await loadProjectDetails(activeProjectId)
    } catch (err) {
      if (activeProjectId) loadTasks(activeProjectId) // Revert
      console.error("Failed to update status", err)
    }
  }

  const handleDeleteTask = async (taskId, e) => {
    e.stopPropagation()
    if (!window.confirm("Delete this task?")) return
    try {
      await deleteTask(taskId)
      setTasks(tasks.filter(t => t.id !== taskId))
      if (activeProjectId) await loadProjectDetails(activeProjectId)
    } catch (err) {
      console.error("Failed to delete task", err)
      // Frontend fallback
      setTasks(tasks.filter(t => t.id !== taskId))
    }
  }

  const handleAutoGenerate = async () => {
    if (!activeProjectId) return
    setIsGenerating(true)
    try {
      const data = await fetchAISuggestions(activeProjectId)
      if (data.suggestions) {
        for (const sugg of data.suggestions) {
          await createTask(activeProjectId, {
            title: sugg.title,
            description: sugg.description
          })
        }
        await loadTasks(activeProjectId)
        await loadProjectDetails(activeProjectId)
      }
    } catch (err) {
      console.error("Failed to generate AI tasks", err)
    } finally {
      setIsGenerating(false)
    }
  }

  /* --- Edit Modal Logic --- */

  const openEditTask = (task) => {
    setEditingTask(task)
    setEditTaskTitle(task.title)
    setEditTaskDesc(task.description || '')
  }

  const submitEditTask = (e) => {
    e.preventDefault()
    if (!editTaskTitle) return
    setTasks(tasks.map(t =>
      t.id === editingTask.id
        ? { ...t, title: editTaskTitle, description: editTaskDesc }
        : t
    ))
    setEditingTask(null)
  }

  return (
    <>
      <MainLayout
        isDarkMode={isDarkMode}
        SidebarComponent={
          <Sidebar
            isDarkMode={isDarkMode}
            toggleTheme={() => setIsDarkMode(!isDarkMode)}
            projects={projects}
            searchQuery={searchQuery}
            setSearchQuery={setSearchQuery}
            setIsProjectModalOpen={setIsProjectModalOpen}
            handleDeleteProject={handleDeleteProject}
          />
        }
      >
        <Routes>
          <Route
            path="/"
            element={<Home isDarkMode={isDarkMode} setIsProjectModalOpen={setIsProjectModalOpen} />}
          />
          <Route
            path="/project/:id"
            element={
              <ProjectBoard
                isDarkMode={isDarkMode}
                tasks={tasks}
                setTasks={setTasks}
                activeProjectObj={activeProjectObj}
                setActiveProjectObj={setActiveProjectObj}
                searchQuery={searchQuery}
                isGenerating={isGenerating}
                handleAutoGenerate={handleAutoGenerate}
                handleDeleteTask={handleDeleteTask}
                handleStatusChange={handleStatusChange}
                openEditTask={openEditTask}
                createTaskReq={handleCreateTaskReq}
              />
            }
          />
        </Routes>
      </MainLayout>

      <ProjectModal
        isOpen={isProjectModalOpen}
        onClose={() => setIsProjectModalOpen(false)}
        isDarkMode={isDarkMode}
        modalProjName={modalProjName}
        setModalProjName={setModalProjName}
        modalProjDesc={modalProjDesc}
        setModalProjDesc={setModalProjDesc}
        handleCreateProjectSubmit={handleCreateProjectSubmit}
      />

      <EditTaskModal
        editingTask={editingTask}
        onClose={() => setEditingTask(null)}
        isDarkMode={isDarkMode}
        editTaskTitle={editTaskTitle}
        setEditTaskTitle={setEditTaskTitle}
        editTaskDesc={editTaskDesc}
        setEditTaskDesc={setEditTaskDesc}
        submitEditTask={submitEditTask}
      />

      {/* Global Scrollbar CSS */}
      <style dangerouslySetInnerHTML={{
        __html: `
        .custom-scrollbar::-webkit-scrollbar {
          width: 8px;
          height: 8px;
        }
        .custom-scrollbar::-webkit-scrollbar-track {
          background-color: transparent;
        }
        .custom-scrollbar::-webkit-scrollbar-thumb {
          background-color: ${isDarkMode ? '#3f3f46' : '#cbd5e1'};
          border-radius: 9999px;
          border: 2px solid transparent;
          background-clip: padding-box;
        }
        .custom-scrollbar::-webkit-scrollbar-thumb:hover {
          background-color: ${isDarkMode ? '#52525b' : '#94a3b8'};
        }
        
        ::-webkit-scrollbar {
          width: 8px;
          height: 8px;
        }
        ::-webkit-scrollbar-track {
          background-color: ${isDarkMode ? '#09090b' : '#f8fafc'};
        }
        ::-webkit-scrollbar-thumb {
          background-color: ${isDarkMode ? '#3f3f46' : '#cbd5e1'};
          border-radius: 9999px;
          border: 2px solid ${isDarkMode ? '#09090b' : '#f8fafc'};
          background-clip: padding-box;
        }
        ::-webkit-scrollbar-thumb:hover {
          background-color: ${isDarkMode ? '#52525b' : '#94a3b8'};
        }
        
        .hide-scrollbar::-webkit-scrollbar {
          display: none;
        }
        .hide-scrollbar {
          -ms-overflow-style: none;
          scrollbar-width: none;
        }
      `}} />
    </>
  )
}