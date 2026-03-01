import React from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import TaskCard from './TaskCard'

export default function KanbanColumn({
    title,
    count,
    tasks,
    isDarkMode,
    openEditTask,
    handleDeleteTask,
    handleStatusChange
}) {
    return (
        <div className={`flex flex-col min-w-0 rounded-2xl border p-4 shadow-sm h-full ${isDarkMode ? 'bg-[#18181b]/50 border-zinc-800/50' : 'bg-white border-slate-200'
            }`}>
            <div className="flex items-center justify-between mb-4 px-1">
                <h3 className={`text-xs font-bold uppercase tracking-widest ${isDarkMode ? 'text-zinc-500' : 'text-slate-500'}`}>
                    {title}
                </h3>
                <span className={`text-[10px] font-bold px-2 py-0.5 rounded-full ${isDarkMode ? 'bg-zinc-800 text-zinc-400' : 'bg-slate-100 text-slate-500'
                    }`}>
                    {count}
                </span>
            </div>

            <div className="flex-1 overflow-y-auto custom-scrollbar pr-2 min-h-0">
                <div className="flex flex-col gap-3 min-h-full">
                    <AnimatePresence>
                        {tasks.map(t => (
                            <TaskCard
                                key={t.id}
                                t={t}
                                isDarkMode={isDarkMode}
                                openEditTask={openEditTask}
                                handleDeleteTask={handleDeleteTask}
                                handleStatusChange={handleStatusChange}
                            />
                        ))}
                        {tasks.length === 0 && (
                            <motion.div
                                initial={{ opacity: 0 }}
                                animate={{ opacity: 1 }}
                                className={`flex-1 flex items-center justify-center p-8 rounded-xl border-2 border-dashed ${isDarkMode ? 'border-zinc-800/50 text-zinc-600' : 'border-slate-200 text-slate-400'
                                    }`}
                            >
                                <span className="text-xs font-medium uppercase tracking-wider">No tasks</span>
                            </motion.div>
                        )}
                    </AnimatePresence>
                </div>
            </div>
        </div>
    )
}
