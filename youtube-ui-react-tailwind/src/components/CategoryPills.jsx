import React from 'react'
import clsx from 'clsx'

export default function CategoryPills({ categories, active, onChange }) {
  return (
    <div className="relative">
      <div className="flex gap-2 overflow-x-auto py-2 no-scrollbar">
        {categories.map((c) => (
          <button
            key={c}
            onClick={() => onChange(c)}
            className={clsx(
              'shrink-0 px-3 py-1.5 rounded-lg text-sm border',
              active === c
                ? 'bg-neutral-900 text-white dark:bg-white dark:text-neutral-900 border-transparent'
                : 'bg-neutral-100 dark:bg-neutral-900 border-neutral-200 dark:border-neutral-800 hover:bg-neutral-200 dark:hover:bg-neutral-800'
            )}
          >
            {c}
          </button>
        ))}
      </div>
    </div>
  )
}
