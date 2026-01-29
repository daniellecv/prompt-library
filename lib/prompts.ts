import { Prompt } from '@/types/prompt'

export function searchPrompts(query: string, prompts: Prompt[]): Prompt[] {
  if (!query.trim()) return prompts
  
  const q = query.toLowerCase()
  return prompts.filter(p =>
    p.title.toLowerCase().includes(q) ||
    p.content.toLowerCase().includes(q) ||
    p.tags.some(tag => tag.toLowerCase().includes(q))
  )
}

export function getAllTags(prompts: Prompt[]): string[] {
  return [...new Set(prompts.flatMap(p => p.tags))].sort()
}

export function filterByTag(tag: string, prompts: Prompt[]): Prompt[] {
  return prompts.filter(p => p.tags.includes(tag))
}