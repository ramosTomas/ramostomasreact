'use client'
import React, { useState, useEffect } from 'react'

interface ContadorPersonalizadoProps {
  title: string;
}

export default function ContadorPersonalizado({ title }: ContadorPersonalizadoProps) {

  const chave = `likes-${title}`
  const [likes, setLikes] = useState<number>(0)

  useEffect(() => {
    const localLikes = localStorage.getItem(chave)
    if (localLikes)
      setLikes(JSON.parse(localLikes))
  }, [chave])

  useEffect(() => {
    localStorage.setItem(chave, JSON.stringify(likes))
  }, [chave, likes])

  return <>
    <button className={"bg-blue-500 text-white p-2 rounded-md"} onClick={() => setLikes(likes + 1)}>Likes: {likes}</button>
  </>
}
