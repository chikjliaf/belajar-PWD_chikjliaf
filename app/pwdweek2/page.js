"use client"

import { useState } from "react"

export default function Home() {
  const [huruf, setHuruf] = useState("")

  function handleKlik(nilai) {
    setHuruf(nilai)
  }

  return (
    <div className="h-screen flex flex-col justify-center items-center gap-4">
      <div className="flex gap-4">
        <button onClick={() => handleKlik("X")}
          className="bg-blue-600 hover:bg-blue-700 text-white font-semibold py-2 px-4 rounded-lg"> X </button>

        <button onClick={() => handleKlik("Y")}
          className="bg-green-600 hover:bg-green-700 text-white font-semibold py-2 px-4 rounded-lg"> Y </button>

        <button onClick={() => handleKlik("Z")}
          className="bg-red-600 hover:bg-red-700 text-white font-semibold py-2 px-4 rounded-lg"> Z </button>
      </div>

      <div className="text-4xl font-bold mt-6">
        {huruf}
      </div>
      
    </div>
  )
}
