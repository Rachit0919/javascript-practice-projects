import React from 'react'
import { Home, PlaySquare, Clock, ListVideo, ThumbsUp, History, Flame, Music, Gamepad2, Film, Radio, Trophy, Podcast, Newspaper } from 'lucide-react'

const Item = ({ icon: Icon, label, active=false }) => (
  <a href="#" className={`flex items-center gap-4 px-3 py-2 rounded-xl hover:bg-neutral-100 dark:hover:bg-neutral-800 ${active ? 'font-medium bg-neutral-100 dark:bg-neutral-800' : ''}`}>
    <Icon size={20} />
    <span className="truncate">{label}</span>
  </a>
)

export default function Sidebar() {
  return (
    <aside className="hidden md:block w-[240px] shrink-0 border-r border-neutral-200/60 dark:border-neutral-800 px-2 py-3 overflow-auto">
      <nav className="space-y-3">
        <div className="grid">
          <Item icon={Home} label="Home" active />
          <Item icon={Flame} label="Trending" />
          <Item icon={ListVideo} label="Subscriptions" />
        </div>

        <div className="border-t border-neutral-200/60 dark:border-neutral-800 pt-3">
          <h4 className="text-sm px-3 mb-1 text-neutral-500">You</h4>
          <div className="grid">
            <Item icon={History} label="History" />
            <Item icon={PlaySquare} label="Your videos" />
            <Item icon={Clock} label="Watch later" />
            <Item icon={ThumbsUp} label="Liked videos" />
          </div>
        </div>

        <div className="border-t border-neutral-200/60 dark:border-neutral-800 pt-3">
          <h4 className="text-sm px-3 mb-1 text-neutral-500">Explore</h4>
          <div className="grid">
            <Item icon={Music} label="Music" />
            <Item icon={Gamepad2} label="Gaming" />
            <Item icon={Film} label="Movies" />
            <Item icon={Radio} label="Live" />
            <Item icon={Trophy} label="Sports" />
            <Item icon={Podcast} label="Podcasts" />
            <Item icon={Newspaper} label="News" />
          </div>
        </div>
      </nav>
    </aside>
  )
}
