import React from 'react'
import VideoCard from './VideoCard.jsx'

export default function VideoGrid({ videos }) {
  return (
    <section className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 2xl:grid-cols-5">
      {videos.map(v => <VideoCard key={v.id} v={v} />)}
    </section>
  )
}
