import React from 'react'
import { Circle, Clock, CheckCircle2 } from 'lucide-react'

export const StatusBadge = ({ status, onClick }) => {
    const map = {
        TODO: { text: 'Todo', color: 'text-zinc-400', bg: 'bg-zinc-800/50', border: 'border-zinc-700', Icon: Circle },
        IN_PROGRESS: { text: 'In Progress', color: 'text-indigo-400', bg: 'bg-indigo-500/10', border: 'border-indigo-500/20', Icon: Clock },
        DONE: { text: 'Done', color: 'text-emerald-400', bg: 'bg-emerald-500/10', border: 'border-emerald-500/20', Icon: CheckCircle2 },
    }

    const config = map[status] || map.TODO
    const Icon = config.Icon

    return (
        <button
            onClick={onClick}
            className={`flex items-center gap-1.5 px-2.5 py-1 rounded-md border border-transparent text-[11px] font-semibold tracking-wide uppercase transition-colors hover:border-zinc-600 ${config.color} ${config.bg} ${config.border}`}
        >
            <Icon size={12} strokeWidth={2.5} />
            {config.text}
        </button>
    )
}

export const IconButton = ({ children, className = '', ...props }) => (
    <button
        className={`p-2 rounded-lg text-zinc-400 hover:text-zinc-200 hover:bg-zinc-800 transition ${className}`}
        {...props}
    >
        {children}
    </button>
)
