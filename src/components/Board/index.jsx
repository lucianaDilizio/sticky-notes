import { useState, useEffect } from 'react'
import { DndContext } from '@dnd-kit/core'
import StickyNote from '../StickyNote'
import './Board.css'

const DEFAULT_W = 220
const DEFAULT_H = 160
const MARGIN = 40

let nextId = 1

const getCurrentTime = () => {
    const now = new Date()
    return now.toLocaleTimeString('es-ES', { hour: '2-digit', minute: '2-digit' })
}

const Board = () => {
    const [notes, setNotes] = useState([])
    const [time, setTime] = useState(getCurrentTime)

    useEffect(() => {
        const interval = setInterval(() => setTime(getCurrentTime()), 10000)
        return () => clearInterval(interval)
    }, [])

    const addNote = () => {
        const x = MARGIN + Math.random() * Math.max(0, window.innerWidth - DEFAULT_W - MARGIN * 2)
        const y = MARGIN + Math.random() * Math.max(0, window.innerHeight - DEFAULT_H - MARGIN * 2 - 72)
        setNotes(prev => [...prev, { id: nextId++, x, y, width: DEFAULT_W, height: DEFAULT_H, text: 'Test sticky' }])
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

    return (
        <div className="board">
            <header className="board__header">
                <span className="board__time">Hoy {time}</span>
                <button className="board__add-btn" onClick={addNote}>
                    + Nota
                </button>
            </header>
            <DndContext onDragEnd={handleDragEnd}>
                <div className="board__canvas">
                    {notes.map(note => (
                        <StickyNote
                            key={note.id}
                            id={note.id}
                            x={note.x}
                            y={note.y}
                            width={note.width}
                            height={note.height}
                            onClose={() => removeNote(note.id)}
                            onResize={handleResize}
                            text={note.text}
                            onTextChange={handleTextChange}
                        />
                    ))}
                </div>
            </DndContext>
        </div>
    )
}

export default Board
