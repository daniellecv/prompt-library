'use client'

import { useState, useEffect } from 'react'
import { Prompt } from '@/types/prompt'
import { getPrompts, addPrompt, updatePrompt, deletePrompt } from '@/lib/storage'
import { searchPrompts, getAllTags, filterByTag } from '@/lib/prompts'
import SearchBar from '@/components/SearchBar'
import TagSelector from '@/components/TagSelector'
import PromptCard from '@/components/PromptCard'
import PromptEditor from '@/components/PromptEditor'
import { Plus } from 'lucide-react'

export default function Home() {
  const [prompts, setPrompts] = useState<Prompt[]>([])
  const [searchQuery, setSearchQuery] = useState('')
  const [selectedTag, setSelectedTag] = useState<string | null>(null)
  const [isEditorOpen, setIsEditorOpen] = useState(false)
  const [editingPrompt, setEditingPrompt] = useState<Prompt | undefined>()

  // Load prompts on mount
  useEffect(() => {
    setPrompts(getPrompts())
  }, [])

  // Filter prompts
  const filteredPrompts = (() => {
    let result = prompts
    if (selectedTag) {
      result = filterByTag(selectedTag, result)
    }
    if (searchQuery) {
      result = searchPrompts(searchQuery, result)
    }
    return result
  })()

  const allTags = getAllTags(prompts)

  const handleSavePrompt = (data: { title: string; content: string; tags: string[] }) => {
    if (editingPrompt) {
      updatePrompt(editingPrompt.id, data)
      setPrompts(getPrompts())
    } else {
      addPrompt(data)
      setPrompts(getPrompts())
    }
    setEditingPrompt(undefined)
  }

  const handleDeletePrompt = (id: string) => {
    if (confirm('Delete this prompt?')) {
      deletePrompt(id)
      setPrompts(getPrompts())
    }
  }

  const openEditor = (prompt?: Prompt) => {
    setEditingPrompt(prompt)
    setIsEditorOpen(true)
  }

  const closeEditor = () => {
    setIsEditorOpen(false)
    setEditingPrompt(undefined)
  }

  return (
    <div className="min-h-screen bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 py-8">
        <div className="flex justify-between items-center mb-8">
          <h1 className="text-3xl font-bold text-gray-900">Prompt Library</h1>
          <button
            onClick={() => openEditor()}
            className="flex items-center gap-2 px-4 py-2 bg-blue-500 text-white rounded-lg hover:bg-blue-600"
          >
            <Plus className="w-5 h-5" />
            New Prompt
          </button>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-4 gap-6">
          {/* Sidebar */}
          <div className="lg:col-span-1 space-y-6">
            <SearchBar value={searchQuery} onChange={setSearchQuery} />
            <TagSelector
              tags={allTags}
              selectedTag={selectedTag}
              onSelectTag={setSelectedTag}
            />
          </div>

          {/* Main Content */}
          <div className="lg:col-span-3">
            {filteredPrompts.length === 0 ? (
              <div className="text-center py-12">
                <p className="text-gray-500 text-lg">
                  {prompts.length === 0
                    ? 'No prompts yet. Create your first one!'
                    : 'No prompts found.'}
                </p>
              </div>
            ) : (
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {filteredPrompts.map(prompt => (
                  <PromptCard
                    key={prompt.id}
                    prompt={prompt}
                    onEdit={() => openEditor(prompt)}
                    onDelete={() => handleDeletePrompt(prompt.id)}
                  />
                ))}
              </div>
            )}
          </div>
        </div>
      </div>

      {isEditorOpen && (
        <PromptEditor
          prompt={editingPrompt}
          onSave={handleSavePrompt}
          onClose={closeEditor}
        />
      )}
    </div>
  )
}