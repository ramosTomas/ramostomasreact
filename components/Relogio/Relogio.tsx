"use client"

import { useState, useEffect } from "react"

export default function Relogio() {
  const [agora, setAgora] = useState<Date | null>(null)

  useEffect(() => {
    setAgora(new Date())

    const intervalo = setInterval(() => {
      setAgora(new Date())
    }, 1000)

    return () => clearInterval(intervalo)
  }, [])

  if (agora === null) {
    return null
  }

  return <span>{agora.toLocaleTimeString("pt-PT")}</span>
}