'use client'
import React, { useState, useEffect } from 'react'

export default function Contador() {

  const [contagem, setContagem] = useState<number>(0);
  const [listaContagem, setListaContagem] = useState<number[]>([])

  function limiteValores() {
    if (contagem <= 0 || contagem >= 10) {
      setContagem(0)
    }
    return contagem
  }

  function coresLimites() {
    if (contagem <= 3) {
      return "text-red-500"
    } else if (contagem <= 7) {
      return "text-yellow-500"
    } else {
      return "text-green-500"
    }
  }

  function atualizarLista(valor: number) {
    if (valor < 0 || valor > 10) return
    setContagem(valor)
    setListaContagem((anterior) => [...anterior, valor])
  }

  useEffect(() => {
    const localContagem = localStorage.getItem("contagem")
    if (localContagem)
      setContagem(parseInt(localContagem))

    const localListaContagem = localStorage.getItem("listaContagem") || "[]"
    setListaContagem(JSON.parse(localListaContagem))
  }, [])

  useEffect(() => {
    if (contagem != 0)
      localStorage.setItem("contagem", JSON.stringify(contagem))

    localStorage.setItem("listaContagem", JSON.stringify(listaContagem))
  }, [contagem, listaContagem])

  return <>
    <h2>Contador: <div className={`inline ${coresLimites()}`}>{contagem}</div></h2>
    <section className={"mt-2"}>
      <button onClick={() => atualizarLista(contagem + 1)} className={"bg-blue-500 text-white p-2.5 rounded-md mr-1"}>+</button>
      <button onClick={() => atualizarLista(contagem - 1)} className={"bg-red-500 text-white p-2.5 rounded-md mr-1"}>-</button>
      <button onClick={() => atualizarLista(0)} className={"bg-yellow-500 text-white p-2.5 rounded-md"}>Reset</button>
    </section>

    <h2>Lista de Contagem:</h2>
    <section>
      <ul>{listaContagem.map((numero, index) => (
        <li key={index}>{numero}</li>
      ))}</ul>
    </section>
  </>
}
