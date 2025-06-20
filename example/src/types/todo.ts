export interface Todo {
  id: number
  text: string
  completed: boolean
  isEditing: boolean
}

export interface TodoHandlers {
  onAdd: (text: string) => void
  onToggle: (id: number) => void
  onEdit: (id: number) => void
  onSave: (id: number, text: string) => void
  onCancel: (id: number) => void
  onDelete: (id: number) => void
  onMarkAllComplete: () => void
  onClearCompleted: () => void
  onDeleteAll: () => void
}
