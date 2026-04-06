import './AddNoteButton.css'

const AddNoteButton = ({ onClick }) => (
    <button className="add-note-btn" onClick={onClick}>
        + Nota
    </button>
)

export default AddNoteButton
