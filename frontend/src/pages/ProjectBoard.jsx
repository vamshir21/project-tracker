import React, { useState } from 'react'
import { useParams } from 'react-router-dom'
import { Plus } from 'lucide-react'
import ProjectHeader from '../components/TaskBoard/ProjectHeader'
import KanbanColumn from '../components/TaskBoard/KanbanColumn'

export default function ProjectBoard({
    isDarkMode,
    tasks,
    activeProjectObj,
    searchQuery,
    isGenerating,
    handleAutoGenerate,
    handleDeleteTask,
    handleStatusChange,
    openEditTask,
    createTaskReq
}) {
    const { id } = useParams()

    const [newTaskTitle, setNewTaskTitle] = useState('')
    const [newTaskDesc, setNewTaskDesc] = useState('')

    // The parent passes down tasks & the active project object.
    // Because they load inside App.jsx routing logic, we just render them here.

    if (!activeProjectObj || activeProjectObj.id !== parseInt(id)) {
        return (
            <div className="flex-1 flex items-center justify-center">
                <div className="w-8 h-8 rounded-full border-2 border-indigo-500/30 border-t-indigo-500 animate-spin"></div>
            </div>
        )
    }

    const filteredTasks = tasks.filter(t =>
        t.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
        (t.description && t.description.toLowerCase().includes(searchQuery.toLowerCase()))
    )

    const grouped = {
        TODO: filteredTasks.filter((t) => t.status === 'TODO'),
        IN_PROGRESS: filteredTasks.filter((t) => t.status === 'IN_PROGRESS'),
        DONE: filteredTasks.filter((t) => t.status === 'DONE'),
    }

    const calculateProgress = () => {
        if (tasks.length === 0) return 0
        const doneTasks = tasks.filter(t => t.status === 'DONE').length
        return Math.round((doneTasks / tasks.length) * 100)
    }

    const displayProgress = activeProjectObj?.progress !== undefined ? activeProjectObj.progress : calculateProgress()

    const submitCreateTask = async (e) => {
        e.preventDefault()
        if (!newTaskTitle) return
        const created = await createTaskReq(activeProjectObj.id, {
            title: newTaskTitle,
            description: newTaskDesc
        })
        if (created) {
            setNewTaskTitle('')
            setNewTaskDesc('')
        }
    }

    return (
        <>
            <ProjectHeader
                activeProjectObj={activeProjectObj}
                displayProgress={displayProgress}
                isGenerating={isGenerating}
                handleAutoGenerate={handleAutoGenerate}
                isDarkMode={isDarkMode}
            />

            <div className="flex-1 p-8 overflow-hidden min-h-0 flex flex-col">
                {/* Create Task Bar */}
                <form onSubmit={submitCreateTask} className="mb-6 flex flex-col md:flex-row gap-3">
                    <input
                        type="text"
                        placeholder="What needs to be done?"
                        value={newTaskTitle}
                        onChange={(e) => setNewTaskTitle(e.target.value)}
                        className={`flex-1 px-4 py-3 rounded-xl border text-[14px] font-medium focus:outline-none focus:border-indigo-500/50 focus:ring-1 focus:ring-indigo-500/50 transition-all shadow-sm ${isDarkMode ? 'bg-[#18181b]/50 border-zinc-800 text-zinc-200 placeholder-zinc-500' : 'bg-white border-slate-200 text-slate-800 placeholder-slate-400'
                            }`}
                    />
                    <div className="flex gap-3">
                        <input
                            type="text"
                            placeholder="Add details / description..."
                            value={newTaskDesc}
                            onChange={(e) => setNewTaskDesc(e.target.value)}
                            className={`flex-1 md:w-80 px-4 py-3 rounded-xl border border-l-0 text-[13px] focus:outline-none focus:border-indigo-500/50 focus:ring-1 focus:ring-indigo-500/50 transition-all shadow-sm ${isDarkMode ? 'bg-[#18181b]/50 border-zinc-800 text-zinc-200 placeholder-zinc-500' : 'bg-white border-slate-200 text-slate-800 placeholder-slate-400'
                                }`}
                        />
                        <button
                            type="submit"
                            disabled={!newTaskTitle}
                            className={`px-5 py-3 rounded-xl text-[13px] font-bold transition-all shadow-sm whitespace-nowrap flex items-center gap-1.5 ${isDarkMode
                                ? 'bg-zinc-800 hover:bg-zinc-700 text-white disabled:opacity-50 disabled:bg-zinc-900 disabled:text-zinc-600 disabled:border disabled:border-zinc-800'
                                : 'bg-slate-100 hover:bg-slate-200 text-slate-700 disabled:bg-slate-50 disabled:text-slate-400 disabled:border disabled:border-slate-100'
                                }`}
                        >
                            Create Task
                        </button>
                    </div>
                </form>

                {/* Kanban Columns */}
                <div className="flex-1 min-h-0 overflow-y-auto overflow-x-hidden custom-scrollbar pr-2">
                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 h-full min-h-[500px]">
                        <KanbanColumn
                            title="To Do"
                            count={grouped.TODO.length}
                            tasks={grouped.TODO}
                            isDarkMode={isDarkMode}
                            openEditTask={openEditTask}
                            handleDeleteTask={handleDeleteTask}
                            handleStatusChange={handleStatusChange}
                        />
                        <KanbanColumn
                            title="In Progress"
                            count={grouped.IN_PROGRESS.length}
                            tasks={grouped.IN_PROGRESS}
                            isDarkMode={isDarkMode}
                            openEditTask={openEditTask}
                            handleDeleteTask={handleDeleteTask}
                            handleStatusChange={handleStatusChange}
                        />
                        <KanbanColumn
                            title="Done"
                            count={grouped.DONE.length}
                            tasks={grouped.DONE}
                            isDarkMode={isDarkMode}
                            openEditTask={openEditTask}
                            handleDeleteTask={handleDeleteTask}
                            handleStatusChange={handleStatusChange}
                        />
                    </div>
                </div>
            </div>
        </>
    )
}
