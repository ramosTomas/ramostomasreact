'use client'
import React, { useState, useEffect } from 'react'

export default function Input() {

  const [listaTexto, setListaTexto] = useState<string[]>([])
  const [tarefa, setTarefa] = useState<string>("")
  const [listaTarefas, setListaTarefas] = useState<string[]>([])

  useEffect(() => {
    const localListaTexto = localStorage.getItem("listaTexto") || "[]"
    setListaTexto(JSON.parse(localListaTexto))
  }, [])

  useEffect(() => {
    localStorage.setItem("listaTexto", JSON.stringify(listaTexto))
  }, [listaTexto])

  return <>
    <h2>Input:</h2>
    <input type="text" className={"border-2 border-blue-600 rounded-md mb-2"} onChange={(event) => setListaTexto((anterior) => [...anterior, event.target.value])}></input>
    <h3>O que foi escrito:</h3>
    <ul>{listaTexto.map((texto, index) => (
      <li key={index}>{texto}</li>
    ))}</ul>

    <h2 className={"inline"}>Escolha:</h2>
    <select>
      <option value="tecnologias">Tecnologias</option>
      <option value="categorias">Categorias</option>
    </select>

    <h2>Escreva uma Tarefa:</h2>
    <input type="text" onChange={(event) => setTarefa(event.target.value)}></input>
    <button onClick={() => setListaTarefas((anterior) => [...anterior, tarefa])}>Submit</button>

    <h3>Lista de Tarefas:</h3>
    <ul>{listaTarefas.map((info, index) => (
      <li key={index}>
        {info}
        <button className={"ml-5 mr-2 bg-red-500 text-white rounded-md p-1"}
          onClick={() => setListaTarefas((anterior) => anterior.filter((_, i) => i != index))}>Apagar</button>
        <button className={" bg-yellow-700 text-white rounded-md p-1"}>Alterar</button>
      </li>
    ))}</ul>
  </>
}
