import React from 'react'
import { Sparkles, CheckCircle, Circle } from 'lucide-react'
export default function ProjectHeader({
    activeProjectObj,
    displayProgress,
    isGenerating,
    handleAutoGenerate,
    isDarkMode
}) {
    if (!activeProjectObj) return null

    return (
        <div className={`p-8 border-b ${isDarkMode ? 'border-zinc-800/40 bg-[#09090b]' : 'border-slate-100 bg-white'}`}>
            <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">

                {/* Project Title & Status */}
                <div className="flex-1 max-w-2xl">
                    <div className="flex items-center gap-4 mb-4">
                        <h1 className={`text-4xl font-extrabold tracking-tight ${isDarkMode ? 'text-white' : 'text-slate-900'}`}>
                            {activeProjectObj.name}
                        </h1>
                        <span className={`px-3 py-1 rounded-full text-xs font-bold tracking-widest uppercase border flex items-center gap-1.5 shadow-sm ${displayProgress === 100
                            ? (isDarkMode ? 'bg-emerald-500/10 text-emerald-400 border-emerald-500/20' : 'bg-emerald-50 text-emerald-600 border-emerald-200')
                            : (isDarkMode ? 'bg-indigo-500/10 text-indigo-400 border-indigo-500/20' : 'bg-indigo-50 text-indigo-600 border-indigo-200')
                            }`}>
                            {displayProgress === 100 ? (
                                <><CheckCircle size={14} className={isDarkMode ? 'text-emerald-500' : 'text-emerald-600'} /> Completed</>
                            ) : (
                                <><Circle size={14} className={isDarkMode ? 'text-indigo-500' : 'text-indigo-600'} /> Active</>
                            )}
                        </span>
                    </div>

                    {activeProjectObj.description ? (
                        <p className={`text-[15px] leading-relaxed mb-6 ${isDarkMode ? 'text-zinc-400' : 'text-slate-500'}`}>
                            {activeProjectObj.description}
                        </p>
                    ) : (
                        <div className="h-4"></div>
                    )}

                    {/* Progress Bar */}
                    <div className="flex items-center gap-4 mt-2">
                        <div className={`h-2 flex-1 rounded-full overflow-hidden ${isDarkMode ? 'bg-zinc-800' : 'bg-slate-100'}`}>
                            <div
                                className={`h-full transition-all duration-700 ease-out rounded-full ${displayProgress === 100
                                    ? 'bg-gradient-to-r from-emerald-500 to-emerald-400'
                                    : 'bg-gradient-to-r from-indigo-500 to-violet-500'
                                    }`}
                                style={{ width: `${displayProgress}%` }}
                            ></div>
                        </div>
                        <span className={`text-sm font-bold min-w-[3rem] text-right ${displayProgress === 100
                            ? (isDarkMode ? 'text-emerald-400' : 'text-emerald-500')
                            : (isDarkMode ? 'text-indigo-400' : 'text-indigo-500')
                            }`}>
                            {displayProgress}%
                        </span>
                    </div>
                </div>

                {/* Action Buttons */}
                <div className="flex items-center gap-3">
                    <button
                        onClick={handleAutoGenerate}
                        disabled={isGenerating}
                        className={`group relative overflow-hidden px-5 py-2.5 rounded-xl text-sm font-semibold transition-all shadow-sm flex items-center gap-2 border ${isDarkMode
                            ? 'bg-indigo-500/10 hover:bg-indigo-500/20 text-indigo-400 border-indigo-500/30 hover:border-indigo-400 disabled:opacity-50 disabled:bg-transparent'
                            : 'bg-indigo-50 hover:bg-indigo-100 text-indigo-600 border-indigo-200 hover:border-indigo-300 disabled:bg-slate-50 disabled:text-slate-400'
                            }`}
                    >
                        {isGenerating ? (
                            <div className="w-5 h-5 border-2 border-indigo-400/30 border-t-indigo-400 rounded-full animate-spin"></div>
                        ) : (
                            <Sparkles size={16} className={`transition-transform duration-300 group-hover:scale-110 ${isDarkMode ? 'text-indigo-400' : 'text-indigo-500'}`} />
                        )}
                        <span className="relative z-10 flex items-center gap-1.5">
                            {isGenerating ? 'Generating Tasks...' : 'AI Auto-generate'}
                        </span>
                    </button>
                </div>

            </div>
        </div >
    )
}
