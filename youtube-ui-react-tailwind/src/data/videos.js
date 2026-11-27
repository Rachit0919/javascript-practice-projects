const make = (id, overrides = {}) => ({
  id,
  title: overrides.title ?? 'How to build a YouTube UI with React & Tailwind (Complete Guide)',
  channel: overrides.channel ?? 'Dev with Jagga',
  views: overrides.views ?? '1.2M views',
  age: overrides.age ?? '2 days ago',
  duration: overrides.duration ?? '12:34',
  tags: overrides.tags ?? ['react', 'programming', 'tailwind'],
  thumbnail: overrides.thumbnail ?? `https://picsum.photos/seed/ytthumb-${id}/640/360`,
  channelAvatar: overrides.channelAvatar ?? `https://picsum.photos/seed/ytavatar-${id}/88/88`
})

const base = [
  make('1'),
  make('2', { title: 'React 19 New Features Explained', tags: ['react'] }),
  make('3', { title: 'TailwindCSS Tips for 2025', tags: ['tailwind'] }),
  make('4', { title: 'Live: Coding a clone app', tags: ['live', 'programming'] }),
  make('5', { title: 'Best Music Mix 2025', tags: ['music'] }),
  make('6', { title: 'Gaming Highlights Compilation', tags: ['gaming'] }),
  make('7', { title: 'Sports Analysis: Finals', tags: ['sports'] }),
  make('8', { title: 'News Recap Today', tags: ['news'] }),
  make('9', { title: 'Podcast: The Dev Talk', tags: ['podcasts'] }),
  make('10', { title: 'Latest Movie Trailers', tags: ['trailers'] }),
  make('11', { title: 'React Performance Patterns', tags: ['react'] }),
  make('12', { title: 'Build faster with Vite', tags: ['programming'] }),
  make('13', { title: 'Next-level UI animations', tags: ['programming'] }),
  make('14', { title: 'Mixes you will love', tags: ['mixes'] }),
  make('15', { title: 'Recently uploaded demo', tags: ['recently uploaded'] })
]

export default base
