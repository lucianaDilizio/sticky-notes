import { useState, useEffect } from 'react'
import './Clock.css'

const getCurrentTime = () =>
    new Date().toLocaleTimeString('es-ES', { weekday: 'long', month: 'long', day: '2-digit', hour: '2-digit', minute: '2-digit' })

const Clock = () => {
    const [time, setTime] = useState(getCurrentTime)

    useEffect(() => {
        const interval = setInterval(() => setTime(getCurrentTime()), 10000)
        return () => clearInterval(interval)
    }, [])

    return <span className="clock">{time.charAt(0).toUpperCase() + time.slice(1)}hs</span>
}

export default Clock
