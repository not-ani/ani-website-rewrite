import type { SceneName } from '@/components/stories/journey/shots'
import { ocw } from './stories/ocw'
import { enkode } from './stories/enkode'

export type Passage = {
  scene: SceneName
  above?: string
  lead: string
  text?: string
  figures?: { value: string; label: string }[]
  link?: { title: string; href: string }
  size?: 'hero' | 'statement' | 'cover'
  theme?: 'night' | 'peach' | 'mint'
}

export type Chapter = {
  id: string
  title: string
  passages: Passage[]
}

export type Story = {
  slug: string
  title: string
  chapters: Chapter[]
}

export const introduction: Chapter = {
  id: 'intro',
  title: 'Introduction',
  passages: [
    {
      scene: 'desk',
      size: 'hero',
      lead: 'In the age of AI, the *stories* behind what we build matter more than ever.'
    },
    {
      scene: 'projects',
      size: 'statement',
      lead: 'The more I build with AI, the less I think *a list of projects* tells you about me.',
      text: 'So I’m writing about why I chose these problems, who I worked with, and the decisions we made along the way.'
    }
  ]
}

// Give each story a stable cover link and scope its chapter links to that story.
export const stories = [ocw, enkode].map(story => ({
  ...story,
  chapters: story.chapters.map((chapter, index) => ({
    ...chapter,
    id: index === 0 ? story.slug : `${story.slug}-${chapter.id}`,
  })),
}))

export const chapters = [introduction, ...stories.flatMap(story => story.chapters)]
