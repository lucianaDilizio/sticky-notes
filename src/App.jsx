import Board from './components/Board'
import { NotesProvider } from './context/NotesContext'

export default function App() {
    return (
        <NotesProvider>
            <Board />
        </NotesProvider>
    )
}
