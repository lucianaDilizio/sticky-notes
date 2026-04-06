import { createContext, useContext, useState, useEffect } from 'react'

export const PASTEL_COLORS = ['#fefce8', '#fce7f3', '#e0f2fe', '#dcfce7', '#ede9fe']

const DEFAULT_W = 220
const DEFAULT_H = 160
const MARGIN = 40

const STORAGE_KEY = 'sticky-notes'

const loadNotes = () => {
    try {
        const raw = localStorage.getItem(STORAGE_KEY)
        return raw ? JSON.parse(raw) : []
    } catch {
        return []
    }
}

let nextId = 1

const NotesContext = createContext(null)

export const NotesProvider = ({ children }) => {
    const [notes, setNotes] = useState(() => {
        const saved = loadNotes()
        if (saved.length > 0) {
            nextId = Math.max(...saved.map(n => n.id)) + 1
        }
        return saved
    })

    useEffect(() => {
        localStorage.setItem(STORAGE_KEY, JSON.stringify(notes))
    }, [notes])

    const addNote = () => {
        const x = MARGIN + Math.random() * Math.max(0, window.innerWidth - DEFAULT_W - MARGIN * 2)
        const y = MARGIN + Math.random() * Math.max(0, window.innerHeight - DEFAULT_H - MARGIN * 2 - 72)
        setNotes(prev => [...prev, { id: nextId++, x, y, width: DEFAULT_W, height: DEFAULT_H, color: PASTEL_COLORS[0] }])
    }

    const removeNote = (id) => {
        setNotes(prev => prev.filter(n => n.id !== id))
    }

    const handleDragEnd = ({ active, delta }) => {
        setNotes(prev =>
            prev.map(note => {
                if (note.id !== active.id) return note
                const newX = Math.max(MARGIN, Math.min(window.innerWidth - note.width - MARGIN, note.x + delta.x))
                const newY = Math.max(MARGIN, Math.min(window.innerHeight - note.height - MARGIN, note.y + delta.y))
                return { ...note, x: newX, y: newY }
            })
        )
    }

    const handleResize = (id, width, height) => {
        setNotes(prev =>
            prev.map(note => note.id === id ? { ...note, width, height } : note)
        )
    }

    const handleTextChange = (id, text) => {
        setNotes(prev =>
            prev.map(note => note.id === id ? { ...note, text } : note)
        )
    }

    const handleColorChange = (id, color) => {
        setNotes(prev =>
            prev.map(note => note.id === id ? { ...note, color } : note)
        )
    }

    return (
        <NotesContext.Provider value={{ notes, addNote, removeNote, handleDragEnd, handleResize, handleTextChange, handleColorChange }}>
            {children}
        </NotesContext.Provider>
    )
}

export const useNotes = () => useContext(NotesContext)
