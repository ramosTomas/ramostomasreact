'use client'
import { useState } from 'react'
export default function Contador() {

  const [contador, setContador] = useState(0)

  return (
    <>
      <button
        onClick={() => setContador(contador + 1)}
      >
        Incrementa
      </button>
      <button>Decrementar</button>
      <button>Reset</button>
    </>
  )
}