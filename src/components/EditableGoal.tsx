"use client"
import { useEffect, useRef, useState } from 'react'

export default function EditableGoal() {
  const [goal, setGoal] = useState("Read 10 pages")
  const [editing, setEditing] = useState(false)
  const ref = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const saved = localStorage.getItem("goal")
    if (saved) setGoal(saved)
  }, [])


  useEffect(() => {
    const timeout = setTimeout(() => {
      localStorage.setItem("goal", goal)
    }, 500)
    return () => clearTimeout(timeout)
  }, [goal])

  return (
    <div className={`p-4 border rounded-xl shadow transition-all duration-300 ${editing ? 'ring-2 ring-blue-500' : ''}`}>
      <h2
        ref={ref}
        contentEditable
        suppressContentEditableWarning
        onBlur={(e) => {
          setGoal(e.currentTarget.innerText)
          setEditing(false)
        }}
        onClick={() => {
          setEditing(true)
          setTimeout(() => ref.current?.focus(), 0)
        }}
        className="text-xl font-semibold cursor-text focus:outline-none"
      >
        {goal}
      </h2>
      {editing && <p className="text-xs text-blue-500 mt-1">Editing... Click outside to save</p>}
    </div>
  )
}
