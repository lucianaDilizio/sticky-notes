import { useNotes } from '../../context/NotesContext'
import './AddNoteButton.css'

const AddNoteButton = () => {
    const { addNote } = useNotes()
    return (
        <button className="add-note-btn" onClick={addNote}>
            + Nota
        </button>
    )
}

export default AddNoteButton
