"use client"
import { useState } from 'react'

export default function EditableGoal() {
  const [goal, setGoal] = useState("Read 10 pages")

  return (
    <div className="p-4 border rounded-xl shadow">
      <h2
        contentEditable
        suppressContentEditableWarning
        onBlur={(e) => setGoal(e.currentTarget.innerText)}
        className="text-xl font-semibold cursor-text"
      >
        {goal}
      </h2>
    </div>
  )
}