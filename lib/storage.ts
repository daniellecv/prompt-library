import { Prompt } from '@/types/prompt'

const STORAGE_KEY = 'prompt-library'

export function getPrompts(): Prompt[] {
  if (typeof window === 'undefined') return []
  try {
    const data = localStorage.getItem(STORAGE_KEY)
    return data ? JSON.parse(data) : []
  } catch {
    return []
  }
}

export function savePrompts(prompts: Prompt[]): void {
  if (typeof window === 'undefined') return
  localStorage.setItem(STORAGE_KEY, JSON.stringify(prompts))
}

export function addPrompt(prompt: Omit<Prompt, 'id' | 'createdAt' | 'updatedAt'>): Prompt {
  const prompts = getPrompts()
  const newPrompt: Prompt = {
    ...prompt,
    id: crypto.randomUUID(),
    createdAt: Date.now(),
    updatedAt: Date.now(),
  }
  prompts.push(newPrompt)
  savePrompts(prompts)
  return newPrompt
}

export function updatePrompt(id: string, updates: Partial<Prompt>): void {
  const prompts = getPrompts()
  const index = prompts.findIndex(p => p.id === id)
  if (index !== -1) {
    prompts[index] = { ...prompts[index], ...updates, updatedAt: Date.now() }
    savePrompts(prompts)
  }
}

export function deletePrompt(id: string): void {
  const prompts = getPrompts().filter(p => p.id !== id)
  savePrompts(prompts)
}