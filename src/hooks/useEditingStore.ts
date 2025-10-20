import { create } from 'zustand'
import { Person, EditableCell } from '@/types'

interface EditingState {
  editingCell: EditableCell | null
  
  // Actions
  startEditing: (rowId: string, column: keyof Person, value: string | number) => void
  stopEditing: () => void
}

export const useEditingStore = create<EditingState>((set) => ({
  editingCell: null,
  
  startEditing: (rowId, column, value) => {
    set({
      editingCell: { rowId, column, value }
    })
  },
  
  stopEditing: () => {
    set({ editingCell: null })
  }
}))