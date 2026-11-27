import React, { useState } from 'react'
import { Menu, Search, Mic, Bell, User, Sun, Moon, Video } from 'lucide-react'
import clsx from 'clsx'

export default function Header({ onToggleTheme }) {
  const [query, setQuery] = useState('')

  return (
    <header className="sticky top-0 z-40 flex items-center justify-between gap-3 px-3 py-2 bg-white/80 backdrop-blur supports-[backdrop-filter]:bg-white/60 dark:bg-neutral-950/80 dark:supports-[backdrop-filter]:bg-neutral-950/60 border-b border-neutral-200/40 dark:border-neutral-800">
      <div className="flex items-center gap-2 min-w-0">
        <button className="p-2 rounded-full hover:bg-neutral-100 dark:hover:bg-neutral-800">
          <Menu size={20} />
        </button>
        <a className="flex items-center gap-2 font-semibold" href="/">
          <div className="w-7 h-5 bg-brand-red rounded-[2px]" />
          <span className="tracking-tight">YouTube</span>
          <span className="text-[10px] -ml-1 text-neutral-500">IN</span>
        </a>
      </div>

      <div className="flex-1 max-w-[720px] hidden md:flex items-center gap-2">
        <div className="flex-1 flex">
          <input
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search"
            className={clsx(
              'w-full h-10 px-4 rounded-l-full border border-neutral-300 dark:border-neutral-700',
              'bg-white dark:bg-neutral-900 focus:outline-none focus:border-neutral-400 dark:focus:border-neutral-600'
            )}
          />
          <button className="h-10 px-5 rounded-r-full border border-l-0 border-neutral-300 dark:border-neutral-700 bg-neutral-100 dark:bg-neutral-800 hover:bg-neutral-200 dark:hover:bg-neutral-700">
            <Search size={18} />
          </button>
        </div>
        <button className="p-2 rounded-full hover:bg-neutral-100 dark:hover:bg-neutral-800">
          <Mic size={20} />
        </button>
      </div>

      <div className="flex items-center gap-1">
        <button className="p-2 rounded-full hover:bg-neutral-100 dark:hover:bg-neutral-800 md:hidden">
          <Search size={20} />
        </button>
        <button className="p-2 rounded-full hover:bg-neutral-100 dark:hover:bg-neutral-800">
          <Video size={20} />
        </button>
        <button className="relative p-2 rounded-full hover:bg-neutral-100 dark:hover:bg-neutral-800">
          <Bell size={20} />
          <span className="absolute -top-0.5 -right-0.5 text-[10px] bg-brand-red text-white px-1 rounded">9+</span>
        </button>
        <button
          onClick={onToggleTheme}
          className="p-2 rounded-full hover:bg-neutral-100 dark:hover:bg-neutral-800"
          aria-label="Toggle theme"
        >
          <Sun className="hidden dark:block" size={20} />
          <Moon className="dark:hidden" size={20} />
        </button>
        <button className="ml-1 w-8 h-8 rounded-full bg-gradient-to-br from-neutral-300 to-neutral-500 dark:from-neutral-700 dark:to-neutral-600 flex items-center justify-center">
          <User size={16} />
        </button>
      </div>
    </header>
  )
}
