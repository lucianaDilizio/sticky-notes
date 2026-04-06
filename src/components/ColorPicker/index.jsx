import { useState } from 'react'
import { PASTEL_COLORS } from '../../context/NotesContext'
import './ColorPicker.css'

const ColorPicker = ({ currentColor, onChange }) => {
    const [open, setOpen] = useState(false)

    const handleToggle = (e) => {
        e.stopPropagation()
        setOpen(prev => !prev)
    }

    const handleSelect = (e, color) => {
        e.stopPropagation()
        onChange(color)
        setOpen(false)
    }

    return (
        <div className="color-picker" onPointerDown={(e) => e.stopPropagation()}>
            <button
                className="color-picker__trigger"
                style={{ background: currentColor }}
                onClick={handleToggle}
                aria-label="Cambiar color"
            />
            {open && (
                <div className="color-picker__palette">
                    {PASTEL_COLORS.map(color => (
                        <button
                            key={color}
                            className={`color-picker__swatch${color === currentColor ? ' color-picker__swatch--active' : ''}`}
                            style={{ background: color }}
                            onClick={(e) => handleSelect(e, color)}
                            aria-label={color}
                        />
                    ))}
                </div>
            )}
        </div>
    )
}

export default ColorPicker
