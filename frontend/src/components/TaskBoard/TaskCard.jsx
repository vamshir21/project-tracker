import React from 'react'
import { motion } from 'framer-motion'
import { Trash2 } from 'lucide-react'
import { StatusBadge } from '../UI/StatusBadge'

export default function TaskCard({ t, isDarkMode, openEditTask, handleDeleteTask, handleStatusChange }) {
    return (
        <motion.div
            layout
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.9 }}
            whileHover={{ y: -2 }}
            onClick={() => openEditTask(t)}
            className={`group p-4 rounded-2xl border transition-all cursor-pointer relative shadow-sm hover:shadow-md ${t.status === 'DONE'
                    ? (isDarkMode ? 'bg-[#09090b] border-zinc-800/40 opacity-60 hover:opacity-100' : 'bg-slate-50 border-slate-200/60 opacity-60 hover:opacity-100')
                    : (isDarkMode ? 'bg-[#18181b] border-zinc-800 hover:border-zinc-700' : 'bg-white border-slate-200 hover:border-slate-300')
                }`}
        >
            <div className="flex flex-col gap-2">
                <div className="flex items-start justify-between gap-3">
                    <h4 className={`text-sm font-semibold leading-snug break-words ${t.status === 'DONE'
                            ? (isDarkMode ? 'text-zinc-500 line-through' : 'text-slate-400 line-through')
                            : (isDarkMode ? 'text-zinc-200' : 'text-slate-800')
                        }`}>
                        {t.title}
                    </h4>
                    <button
                        onClick={(e) => handleDeleteTask(t.id, e)}
                        className={`opacity-0 group-hover:opacity-100 p-1.5 rounded-md transition-all shrink-0 ${isDarkMode ? 'text-zinc-600 hover:bg-red-500/10 hover:text-red-400' : 'text-slate-400 hover:bg-red-50 hover:text-red-500'
                            }`}
                        title="Delete Task"
                    >
                        <Trash2 size={14} />
                    </button>
                </div>

                {t.description && (
                    <p className={`text-xs line-clamp-2 ${isDarkMode ? 'text-zinc-500' : 'text-slate-500'}`}>
                        {t.description}
                    </p>
                )}

                <div className="flex items-center justify-between mt-3 pt-3 border-t border-dashed border-zinc-800/30">
                    <StatusBadge
                        status={t.status}
                        onClick={(e) => {
                            e.stopPropagation()
                            const nextMapping = {
                                TODO: 'IN_PROGRESS',
                                IN_PROGRESS: 'DONE',
                                DONE: 'TODO'
                            }
                            handleStatusChange(t.id, t.status, nextMapping[t.status])
                        }}
                    />
                    <span className={`text-[10px] font-mono ${isDarkMode ? 'text-zinc-600' : 'text-slate-400'}`}>
                        #{t.id}
                    </span>
                </div>
            </div>
        </motion.div>
    )
}
