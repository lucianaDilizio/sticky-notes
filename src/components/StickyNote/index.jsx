import { useRef } from 'react'
import { useDraggable } from '@dnd-kit/core'
import { CSS } from '@dnd-kit/utilities'
import ColorPicker from '../ColorPicker'
import './StickyNote.css'

const MIN_W = 160
const MIN_H = 120

const StickyNote = ({ id, x, y, width, height, text, color, onClose, onResize, onTextChange, onColorChange }) => {
    const { attributes, listeners, setNodeRef, transform, isDragging } = useDraggable({ id })
    const resizeStart = useRef(null)

    const style = {
        position: 'absolute',
        left: x,
        top: y,
        width,
        height,
        background: color,
        transform: CSS.Translate.toString(transform),
        zIndex: isDragging ? 1000 : 1,
    }

    const handleResizePointerDown = (e) => {
        e.stopPropagation()
        e.preventDefault()
        resizeStart.current = { x: e.clientX, y: e.clientY, w: width, h: height }

        const onPointerMove = (ev) => {
            const dx = ev.clientX - resizeStart.current.x
            const dy = ev.clientY - resizeStart.current.y
            const newW = Math.max(MIN_W, resizeStart.current.w + dx)
            const newH = Math.max(MIN_H, resizeStart.current.h + dy)
            onResize(id, newW, newH)
        }

        const onPointerUp = () => {
            window.removeEventListener('pointermove', onPointerMove)
            window.removeEventListener('pointerup', onPointerUp)
            resizeStart.current = null
        }

        window.addEventListener('pointermove', onPointerMove)
        window.addEventListener('pointerup', onPointerUp)
    }

    return (
        <div
            ref={setNodeRef}
            style={style}
            className={`sticky-note${isDragging ? ' sticky-note--dragging' : ''}`}
            {...listeners}
            {...attributes}
        >
            <div className="sticky-note__header">
                <ColorPicker currentColor={color} onChange={(c) => onColorChange(id, c)} />
                <button
                    className="sticky-note__close"
                    onClick={(e) => { e.stopPropagation(); onClose() }}
                    onPointerDown={(e) => e.stopPropagation()}
                    aria-label="Cerrar nota"
                >
                    ×
                </button>
            </div>
            <div className="sticky-note__body">
                <textarea
                    className="sticky-note__textarea"
                    value={text}
                    onChange={(e) => onTextChange(id, e.target.value)}
                    onPointerDown={(e) => e.stopPropagation()}
                    onKeyDown={(e) => e.stopPropagation()}
                    placeholder="Escribe aquí..."
                    spellCheck={false}
                />
            </div>
            <div
                className="sticky-note__resize-handle"
                onPointerDown={handleResizePointerDown}
            />
        </div>
    )
}

export default StickyNote
