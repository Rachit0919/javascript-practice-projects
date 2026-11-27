import React, { useMemo, useState } from 'react'
import Header from './components/Header.jsx'
import Sidebar from './components/Sidebar.jsx'
import CategoryPills from './components/CategoryPills.jsx'
import VideoGrid from './components/VideoGrid.jsx'
import videosData from './data/videos.js'
import categories from './data/categories.js'

export default function App() {
  const [dark, setDark] = useState(true)
  const [activeCategory, setActiveCategory] = useState('All')
  const videos = useMemo(() => {
    if (activeCategory === 'All') return videosData
    return videosData.filter(v => v.tags.includes(activeCategory.toLowerCase()))
  }, [activeCategory])

  return (
    <div className={dark ? 'dark' : ''}>
      <div className="min-h-screen grid grid-rows-[auto,1fr] grid-cols-1 bg-white text-neutral-900 dark:bg-neutral-950 dark:text-neutral-100">
        <Header onToggleTheme={() => setDark(d => !d)} />
        <div className="grid grid-cols-[auto,1fr] gap-0 h-full">
          <Sidebar />
          <main className="flex flex-col overflow-hidden">
            <div className="border-b border-neutral-200/20 px-4">
              <CategoryPills
                categories={categories}
                active={activeCategory}
                onChange={setActiveCategory}
              />
            </div>
            <div className="p-4 overflow-auto">
              <VideoGrid videos={videos} />
            </div>
          </main>
        </div>
      </div>
    </div>
  )
}
