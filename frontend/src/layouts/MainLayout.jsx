import React from 'react'

export default function MainLayout({ children, isDarkMode, SidebarComponent }) {
    return (
        <div className={`flex h-screen overflow-hidden font-sans relative transition-colors duration-300 ${isDarkMode ? 'bg-[#09090b] text-zinc-200' : 'bg-slate-50 text-slate-900'
            }`}>
            {SidebarComponent}
            <main className="flex-1 flex flex-col min-w-0 bg-transparent h-full relative z-0">
                {children}
            </main>
        </div>
    )
}
