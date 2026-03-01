import React from 'react'
import { Folder, Plus, Search, CloudLightning, Sun, Moon, Trash2 } from 'lucide-react'
import { IconButton } from '../UI/StatusBadge'
import { NavLink, Link } from 'react-router-dom'

export default function Sidebar({
    isDarkMode,
    toggleTheme,
    projects,
    searchQuery,
    setSearchQuery,
    setIsProjectModalOpen,
    handleDeleteProject
}) {
    return (
        <aside className={`w-[280px] border-r flex flex-col justify-between z-10 transition-colors duration-300 ${isDarkMode ? 'bg-[#09090b] border-zinc-800/50' : 'bg-white border-slate-200'
            }`}>
            <div className="flex flex-col h-full">
                {/* Logo Brand */}
                <div className="p-6">
                    <Link to="/" className="flex items-center gap-3 text-lg font-bold tracking-tight px-2 hover:opacity-80 transition-opacity">
                        <div className="bg-indigo-500/10 p-1.5 rounded-lg border border-indigo-500/20 text-indigo-500 shadow-[0_0_15px_rgba(99,102,241,0.2)]">
                            <CloudLightning size={20} strokeWidth={2.5} />
                        </div>
                        <span className={`bg-clip-text text-transparent bg-gradient-to-r ${isDarkMode ? 'from-white to-zinc-400' : 'from-slate-900 to-slate-600'}`}>
                            LeanBoard
                        </span>
                    </Link>
                </div>

                <div className="px-6 pb-4">
                    {/* Global Search */}
                    <div className={`flex items-center gap-2 border rounded-xl px-3 py-2 mb-6 focus-within:ring-1 focus-within:ring-indigo-500/50 focus-within:border-indigo-500/50 transition-all ${isDarkMode ? 'bg-zinc-900 border-zinc-800' : 'bg-slate-100 border-slate-200'
                        }`}>
                        <Search size={14} className={isDarkMode ? 'text-zinc-500' : 'text-slate-400'} />
                        <input
                            type="text"
                            placeholder="Search tasks..."
                            value={searchQuery}
                            onChange={(e) => setSearchQuery(e.target.value)}
                            className={`bg-transparent border-none text-xs w-full focus:outline-none ${isDarkMode ? 'text-zinc-300 placeholder-zinc-600' : 'text-slate-800 placeholder-slate-400'
                                }`}
                        />
                    </div>

                    {/* Projects Nav */}
                    <div className="flex flex-col gap-1.5 flex-1">
                        <div className={`flex flex-row items-center justify-between text-[11px] font-bold uppercase tracking-widest mb-3 px-2 ${isDarkMode ? 'text-zinc-500' : 'text-slate-400'
                            }`}>
                            <span>Projects</span>
                            <IconButton onClick={() => setIsProjectModalOpen(true)} className={`p-1 -mr-1 ${isDarkMode ? 'hover:bg-zinc-800/80 hover:text-white' : 'hover:bg-slate-200 hover:text-slate-900'
                                }`}>
                                <Plus size={14} />
                            </IconButton>
                        </div>

                        <div className="overflow-y-auto max-h-[calc(100vh-320px)] custom-scrollbar space-y-1 pr-2">
                            {projects.map((p) => (
                                <NavLink
                                    key={p.id}
                                    to={`/project/${p.id}`}
                                    className={({ isActive }) =>
                                        `flex items-center justify-between w-full text-left px-3 py-2.5 rounded-xl text-sm transition-all duration-200 group ${isActive
                                            ? (isDarkMode ? 'bg-zinc-800/80 text-white font-medium shadow-sm' : 'bg-indigo-50 text-indigo-900 font-medium shadow-sm')
                                            : (isDarkMode ? 'text-zinc-400 hover:text-zinc-200 hover:bg-zinc-800/40' : 'text-slate-500 hover:text-slate-800 hover:bg-slate-100/80')
                                        }`
                                    }
                                >
                                    {({ isActive }) => (
                                        <>
                                            <div className="flex items-center gap-3 truncate">
                                                <Folder
                                                    size={16}
                                                    className={isActive ? "text-indigo-500" : (isDarkMode ? "text-zinc-600 group-hover:text-zinc-400" : "text-slate-400 group-hover:text-slate-600")}
                                                    fill={isActive ? "currentColor" : "none"}
                                                    fillOpacity={0.2}
                                                />
                                                <span className="truncate">{p.name}</span>
                                            </div>

                                            <div className="flex items-center gap-2">
                                                <button
                                                    onClick={(e) => handleDeleteProject(p.id, e)}
                                                    className={`opacity-0 group-hover:opacity-100 transition-colors p-1 ${isDarkMode ? 'text-zinc-500 hover:text-red-400' : 'text-slate-400 hover:text-red-500'
                                                        }`}
                                                    title="Delete Project"
                                                >
                                                    <Trash2 size={13} strokeWidth={2.5} />
                                                </button>
                                            </div>
                                        </>
                                    )}
                                </NavLink>
                            ))}
                        </div>
                    </div>
                </div>
            </div>

            <div className={`p-6 border-t flex items-center justify-between ${isDarkMode ? 'border-zinc-800/40' : 'border-slate-100'}`}>
                <span className={`text-[10px] font-bold uppercase tracking-widest ${isDarkMode ? 'text-zinc-500' : 'text-slate-400'}`}>
                    Theme
                </span>
                <button
                    onClick={toggleTheme}
                    className={`p-2 rounded-xl transition-all ${isDarkMode ? 'bg-zinc-800/50 text-zinc-400 hover:text-white hover:bg-zinc-700' : 'bg-slate-100 text-slate-500 hover:text-slate-900 hover:bg-slate-200'
                        }`}
                    title="Toggle Theme"
                >
                    {isDarkMode ? <Sun size={16} /> : <Moon size={16} />}
                </button>
            </div>
        </aside>
    )
}
