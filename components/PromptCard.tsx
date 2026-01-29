'use client'

import { Prompt } from '@/types/prompt'
import { Pencil, Trash2, Copy } from 'lucide-react'

type PromptCardProps = {
  prompt: Prompt
  onEdit: () => void
  onDelete: () => void
}

export default function PromptCard({ prompt, onEdit, onDelete }: PromptCardProps) {
  const handleCopy = () => {
    navigator.clipboard.writeText(prompt.content)
  }

  return (
    <div className="border border-gray-200 rounded-lg p-4 hover:shadow-md transition">
      <div className="flex justify-between items-start mb-2">
        <h3 className="font-semibold text-lg">{prompt.title}</h3>
        <div className="flex gap-2">
          <button onClick={handleCopy} className="text-gray-500 hover:text-blue-500">
            <Copy className="w-4 h-4" />
          </button>
          <button onClick={onEdit} className="text-gray-500 hover:text-blue-500">
            <Pencil className="w-4 h-4" />
          </button>
          <button onClick={onDelete} className="text-gray-500 hover:text-red-500">
            <Trash2 className="w-4 h-4" />
          </button>
        </div>
      </div>
      
      <p className="text-gray-600 text-sm mb-3 line-clamp-2">
        {prompt.content.slice(0, 150)}...
      </p>
      
      <div className="flex flex-wrap gap-1">
        {prompt.tags.map(tag => (
          <span key={tag} className="px-2 py-0.5 bg-blue-100 text-blue-700 text-xs rounded">
            {tag}
          </span>
        ))}
      </div>
    </div>
  )
}