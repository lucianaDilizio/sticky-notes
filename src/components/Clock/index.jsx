import { useState, useEffect } from 'react'
import './Clock.css'

const getCurrentTime = () =>
    new Date().toLocaleTimeString('es-ES', { hour: '2-digit', minute: '2-digit' })

const Clock = () => {
    const [time, setTime] = useState(getCurrentTime)

    useEffect(() => {
        const interval = setInterval(() => setTime(getCurrentTime()), 10000)
        return () => clearInterval(interval)
    }, [])

    return <span className="clock">Hoy {time}</span>
}

export default Clock
