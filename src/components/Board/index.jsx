import { DndContext } from '@dnd-kit/core'
import { useNotes } from '../../context/NotesContext'
import StickyNote from '../StickyNote'
import Clock from '../Clock'
import AddNoteButton from '../AddNoteButton'
import './Board.css'

const Board = () => {
    const { notes, removeNote, handleDragEnd, handleResize, handleTextChange, handleColorChange } = useNotes()

    useMemo(() => {
        const savedNotes = localStorage.getItem('notes')
    }, [notes])

    return (
        <div className="board">
            <header className="board__header">
                <Clock />
                <AddNoteButton />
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
                            color={note.color}
                            onColorChange={handleColorChange}
                        />
                    ))}
                </div>
            </DndContext>
        </div>
    )
}

export default Board
