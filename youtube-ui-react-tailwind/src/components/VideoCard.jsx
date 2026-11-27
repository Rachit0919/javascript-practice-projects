import React from 'react'
import { MoreVertical } from 'lucide-react'

export default function VideoCard({ v }) {
  return (
    <article className="group">
      <div className="relative rounded-xl overflow-hidden bg-neutral-200 dark:bg-neutral-800 aspect-video">
        <img
          src={v.thumbnail}
          alt={v.title}
          className="w-full h-full object-cover group-hover:scale-[1.02] transition-transform duration-300"
          loading="lazy"
        />
        <span className="absolute bottom-2 right-2 text-xs bg-neutral-900/90 text-white px-1.5 py-0.5 rounded">{v.duration}</span>
      </div>

      <div className="flex gap-3 mt-3">
        <img
          src={v.channelAvatar}
          alt=""
          className="w-10 h-10 rounded-full object-cover bg-neutral-300 dark:bg-neutral-700"
          loading="lazy"
        />
        <div className="min-w-0 flex-1">
          <h3 className="font-medium leading-tight line-clamp-2">{v.title}</h3>
          <p className="text-sm text-neutral-500 mt-0.5">{v.channel}</p>
          <p className="text-xs text-neutral-500">{v.views} • {v.age}</p>
        </div>
        <button className="self-start p-1 rounded-full hover:bg-neutral-100 dark:hover:bg-neutral-800">
          <MoreVertical size={18} />
        </button>
      </div>
    </article>
  )
}
