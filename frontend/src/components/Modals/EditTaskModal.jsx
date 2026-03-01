import React from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { X } from 'lucide-react'
import { StatusBadge } from '../UI/StatusBadge'

export default function EditTaskModal({
    editingTask,
    onClose,
    isDarkMode,
    editTaskTitle,
    setEditTaskTitle,
    editTaskDesc,
    setEditTaskDesc,
    submitEditTask
}) {
    return (
        <AnimatePresence>
            {editingTask && (
                <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-sm">
                    <motion.div
                        initial={{ opacity: 0, scale: 0.95, y: 10 }}
                        animate={{ opacity: 1, scale: 1, y: 0 }}
                        exit={{ opacity: 0, scale: 0.95, y: 10 }}
                        className={`border rounded-2xl p-7 w-full max-w-lg shadow-2xl relative ${isDarkMode ? 'bg-[#18181b] border-zinc-800' : 'bg-white border-slate-200'
                            }`}
                    >
                        <button
                            onClick={onClose}
                            className={`absolute top-5 right-5 transition rounded-full p-1.5 ${isDarkMode ? 'text-zinc-500 hover:text-zinc-300 bg-zinc-900' : 'text-slate-400 hover:text-slate-600 bg-slate-100'
                                }`}
                        >
                            <X size={16} />
                        </button>

                        <div className="flex items-center gap-3 mb-1">
                            <span className={`border px-2 py-0.5 rounded text-[10px] font-bold uppercase tracking-wider ${isDarkMode ? 'bg-indigo-500/10 text-indigo-400 border-indigo-500/20' : 'bg-indigo-50 text-indigo-600 border-indigo-200'
                                }`}>
                                Task #{editingTask.id}
                            </span>
                            <h2 className={`text-xl font-bold ${isDarkMode ? 'text-white' : 'text-slate-900'}`}>Edit Task</h2>
                        </div>
                        <p className={`text-sm mb-8 mt-1 ${isDarkMode ? 'text-zinc-400' : 'text-slate-500'}`}>Update task details and description.</p>

                        <form onSubmit={submitEditTask} className="flex flex-col gap-6">
                            <div>
                                <label className={`block text-xs font-bold mb-2 uppercase tracking-wider ${isDarkMode ? 'text-zinc-500' : 'text-slate-400'}`}>Task Title</label>
                                <input
                                    autoFocus
                                    placeholder="What needs to be done?"
                                    value={editTaskTitle}
                                    onChange={(e) => setEditTaskTitle(e.target.value)}
                                    className={`w-full h-12 border rounded-xl px-4 text-[15px] font-medium focus:outline-none focus:border-indigo-500/50 focus:ring-1 focus:ring-indigo-500/50 transition-all ${isDarkMode
                                            ? 'bg-[#09090b] border-zinc-800 text-zinc-200 placeholder-zinc-600'
                                            : 'bg-slate-50 border-slate-200 text-slate-900 placeholder-slate-400'
                                        }`}
                                    required
                                />
                            </div>

                            <div className="mb-2">
                                <label className={`block text-xs font-bold mb-2 uppercase tracking-wider ${isDarkMode ? 'text-zinc-500' : 'text-slate-400'}`}>
                                    Detailed Description <span className={`font-normal lowercase ${isDarkMode ? 'text-zinc-700' : 'text-slate-300'}`}>(Optional)</span>
                                </label>
                                <textarea
                                    placeholder="Add more context to this task..."
                                    value={editTaskDesc}
                                    onChange={(e) => setEditTaskDesc(e.target.value)}
                                    className={`w-full h-36 border rounded-xl px-4 py-3 text-[14px] focus:outline-none focus:border-indigo-500/50 focus:ring-1 focus:ring-indigo-500/50 resize-none transition-all leading-relaxed ${isDarkMode
                                            ? 'bg-[#09090b] border-zinc-800 text-zinc-200 placeholder-zinc-600'
                                            : 'bg-slate-50 border-slate-200 text-slate-900 placeholder-slate-400'
                                        }`}
                                />
                            </div>

                            <div className={`flex items-center justify-between pt-4 border-t ${isDarkMode ? 'border-zinc-800/50' : 'border-slate-100'}`}>
                                <StatusBadge status={editingTask.status} onClick={(e) => { e.preventDefault() }} />

                                <div className="flex items-center gap-3">
                                    <button
                                        type="button"
                                        onClick={onClose}
                                        className={`px-5 py-2.5 rounded-xl text-sm font-semibold transition-colors ${isDarkMode ? 'text-zinc-400 hover:text-white hover:bg-zinc-800/50' : 'text-slate-500 hover:text-slate-900 hover:bg-slate-100'
                                            }`}
                                    >
                                        Cancel
                                    </button>
                                    <button
                                        type="submit"
                                        disabled={!editTaskTitle}
                                        className={`px-6 py-2.5 rounded-xl text-sm font-semibold transition-all shadow-sm ${isDarkMode
                                                ? 'bg-indigo-600 hover:bg-indigo-500 text-white disabled:opacity-50 disabled:bg-zinc-800 disabled:text-zinc-500'
                                                : 'bg-indigo-600 hover:bg-indigo-700 text-white disabled:bg-slate-100 disabled:text-slate-400'
                                            }`}
                                    >
                                        Save Changes
                                    </button>
                                </div>
                            </div>
                        </form>
                    </motion.div>
                </div>
            )}
        </AnimatePresence>
    )
}
