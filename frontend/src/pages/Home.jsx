import React from 'react'
import { Folder, Plus, CloudLightning, Sparkles, CheckCircle } from 'lucide-react'

export default function Home({ isDarkMode, setIsProjectModalOpen }) {
    return (
        <div className="flex-1 flex flex-col items-center justify-center p-8 text-center mx-auto w-full relative h-full">

            {/* Ambient Background Elements for Home Page */}
            {isDarkMode && (
                <>
                    <div className="absolute top-[20%] right-[10%] w-[30%] h-[40%] rounded-full bg-indigo-600/10 blur-[120px] pointer-events-none"></div>
                    <div className="absolute bottom-[10%] left-[20%] w-[25%] h-[30%] rounded-full bg-violet-600/5 blur-[100px] pointer-events-none"></div>
                </>
            )}

            <div className={`w-24 h-24 rounded-[2rem] flex items-center justify-center mb-8 relative ${isDarkMode ? 'bg-zinc-900 border border-zinc-800/80 shadow-[0_0_40px_rgba(0,0,0,0.5)]' : 'bg-white border border-slate-200 shadow-xl'
                }`}>
                <div className="absolute inset-0 rounded-[2rem] bg-gradient-to-br from-indigo-500/20 to-violet-500/20 opacity-50 blur-md pointer-events-none"></div>
                <CloudLightning size={44} strokeWidth={2} className={isDarkMode ? 'text-indigo-400' : 'text-indigo-500'} />
            </div>

            <h2 className={`text-4xl md:text-5xl font-extrabold mb-5 tracking-tight ${isDarkMode ? 'text-white' : 'text-slate-900'}`}>
                The intelligent way to <br className="hidden md:block" />
                <span className="text-transparent bg-clip-text bg-gradient-to-r from-indigo-500 to-violet-400">build software</span>.
            </h2>

            <p className={`text-lg mb-10 max-w-xl leading-relaxed mx-auto ${isDarkMode ? 'text-zinc-400' : 'text-slate-500'}`}>
                LeanBoard gives you a beautiful, dynamic workspace. Open a project from the sidebar to start writing tasks, or let our AI instantly break down complex features for you.
            </p>

            <div className="flex flex-col sm:flex-row items-center justify-center gap-4 w-full">
                <button
                    onClick={() => setIsProjectModalOpen(true)}
                    className={`group relative overflow-hidden font-semibold text-[15px] px-8 py-4 rounded-2xl transition-all shadow-lg flex items-center gap-2 ${isDarkMode
                            ? 'bg-indigo-600 text-white hover:shadow-[0_0_30px_rgba(99,102,241,0.4)]'
                            : 'bg-indigo-600 text-white hover:bg-indigo-700 hover:shadow-[0_10px_30px_rgba(99,102,241,0.2)]'
                        }`}
                >
                    <span className="absolute inset-0 bg-white/20 translate-y-full group-hover:translate-y-0 transition-transform duration-300 ease-out"></span>
                    <Plus size={18} className="relative z-10" />
                    <span className="relative z-10">Create Your First Project</span>
                </button>
            </div>

            {/* Simulated Workflow UI Elements at bottom */}
            <div className={`mt-16 pt-8 border-t w-full max-w-3xl mx-auto flex items-center justify-center gap-8 md:gap-16 opacity-60 ${isDarkMode ? 'border-zinc-800/40' : 'border-slate-200'
                }`}>
                <div className="flex flex-col items-center gap-3">
                    <div className={`p-3 rounded-full ${isDarkMode ? 'bg-zinc-900 text-zinc-600' : 'bg-slate-100 text-slate-400'}`}><Folder size={20} /></div>
                    <span className={`text-[11px] font-bold uppercase tracking-widest ${isDarkMode ? 'text-zinc-600' : 'text-slate-400'}`}>Organize</span>
                </div>
                <div className={`h-px w-10 ${isDarkMode ? 'bg-zinc-800' : 'bg-slate-200'}`}></div>
                <div className="flex flex-col items-center gap-3">
                    <div className={`p-3 rounded-full ${isDarkMode ? 'bg-zinc-900 text-zinc-600' : 'bg-slate-100 text-slate-400'}`}><Sparkles size={20} /></div>
                    <span className={`text-[11px] font-bold uppercase tracking-widest ${isDarkMode ? 'text-zinc-600' : 'text-slate-400'}`}>Generate</span>
                </div>
                <div className={`h-px w-10 ${isDarkMode ? 'bg-zinc-800' : 'bg-slate-200'}`}></div>
                <div className="flex flex-col items-center gap-3">
                    <div className={`p-3 rounded-full ${isDarkMode ? 'bg-zinc-900 text-zinc-600' : 'bg-slate-100 text-slate-400'}`}><CheckCircle size={20} /></div>
                    <span className={`text-[11px] font-bold uppercase tracking-widest ${isDarkMode ? 'text-zinc-600' : 'text-slate-400'}`}>Complete</span>
                </div>
            </div>
        </div>
    )
}
