import React from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { X, Folder } from 'lucide-react'

export default function ProjectModal({
    isOpen,
    onClose,
    isDarkMode,
    modalProjName,
    setModalProjName,
    modalProjDesc,
    setModalProjDesc,
    handleCreateProjectSubmit
}) {
    return (
        <AnimatePresence>
            {isOpen && (
                <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-sm">
                    <motion.div
                        initial={{ opacity: 0, scale: 0.95, y: 10 }}
                        animate={{ opacity: 1, scale: 1, y: 0 }}
                        exit={{ opacity: 0, scale: 0.95, y: 10 }}
                        className={`border rounded-2xl p-7 w-full max-w-md shadow-2xl relative ${isDarkMode ? 'bg-[#18181b] border-zinc-800' : 'bg-white border-slate-200'
                            }`}
                    >
                        <button
                            onClick={onClose}
                            className={`absolute top-5 right-5 transition rounded-full p-1.5 ${isDarkMode ? 'text-zinc-500 hover:text-zinc-300 bg-zinc-900' : 'text-slate-400 hover:text-slate-600 bg-slate-100'
                                }`}
                        >
                            <X size={16} />
                        </button>

                        <div className="flex items-center gap-3 mb-2">
                            <div className={`p-2 rounded-lg border ${isDarkMode ? 'bg-indigo-500/10 text-indigo-400 border-indigo-500/20' : 'bg-indigo-50 text-indigo-500 border-indigo-100'
                                }`}>
                                <Folder size={20} />
                            </div>
                            <h2 className={`text-xl font-bold ${isDarkMode ? 'text-white' : 'text-slate-900'}`}>New Workspace</h2>
                        </div>
                        <p className={`text-sm mb-6 ${isDarkMode ? 'text-zinc-400' : 'text-slate-500'}`}>Create a new project environment for your tasks.</p>

                        <form onSubmit={handleCreateProjectSubmit} className="flex flex-col gap-5">
                            <div>
                                <label className={`block text-xs font-bold mb-2 uppercase tracking-wider ${isDarkMode ? 'text-zinc-500' : 'text-slate-400'}`}>Project Name</label>
                                <input
                                    autoFocus
                                    placeholder="e.g. Q4 Marketing Campaign"
                                    value={modalProjName}
                                    onChange={(e) => setModalProjName(e.target.value)}
                                    className={`w-full h-12 border rounded-xl px-4 text-[15px] font-medium focus:outline-none focus:border-indigo-500/50 focus:ring-1 focus:ring-indigo-500/50 transition-all ${isDarkMode
                                            ? 'bg-[#09090b] border-zinc-800 text-zinc-200 placeholder-zinc-600'
                                            : 'bg-slate-50 border-slate-200 text-slate-900 placeholder-slate-400'
                                        }`}
                                    required
                                />
                            </div>

                            <div className="mb-2">
                                <label className={`block text-xs font-bold mb-2 uppercase tracking-wider ${isDarkMode ? 'text-zinc-500' : 'text-slate-400'}`}>
                                    Description <span className={`font-normal lowercase ${isDarkMode ? 'text-zinc-700' : 'text-slate-300'}`}>(Optional)</span>
                                </label>
                                <textarea
                                    placeholder="Brief details about this project..."
                                    value={modalProjDesc}
                                    onChange={(e) => setModalProjDesc(e.target.value)}
                                    className={`w-full h-28 border rounded-xl px-4 py-3 text-[15px] focus:outline-none focus:border-indigo-500/50 focus:ring-1 focus:ring-indigo-500/50 resize-none transition-all ${isDarkMode
                                            ? 'bg-[#09090b] border-zinc-800 text-zinc-200 placeholder-zinc-600'
                                            : 'bg-slate-50 border-slate-200 text-slate-900 placeholder-slate-400'
                                        }`}
                                />
                            </div>

                            <div className={`flex items-center justify-end gap-3 pt-4 border-t ${isDarkMode ? 'border-zinc-800/50' : 'border-slate-100'}`}>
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
                                    disabled={!modalProjName}
                                    className={`px-6 py-2.5 rounded-xl text-sm font-semibold transition-all shadow-sm ${isDarkMode
                                            ? 'bg-indigo-600 hover:bg-indigo-500 text-white disabled:opacity-50 disabled:bg-zinc-800 disabled:text-zinc-500'
                                            : 'bg-indigo-600 hover:bg-indigo-700 text-white disabled:bg-slate-100 disabled:text-slate-400'
                                        }`}
                                >
                                    Create Workspace
                                </button>
                            </div>
                        </form>
                    </motion.div>
                </div>
            )}
        </AnimatePresence>
    )
}
