"use client"
import React, { useEffect, useState } from 'react'

export default function Input() {

  const [input, setInput] = useState<string>("");
  const [listaInputs, setListaInputs] = useState<string[]>([]);

  const [inputTarefas, setInputTarefas] = useState<string>("");
  const [listaTarefas, setListaTarefas] = useState<string[]>([]);

  useEffect(() => {
    const localListaInputs = localStorage.getItem("listaInputs");
    if (localListaInputs) {
      setListaInputs(JSON.parse(localListaInputs));
    }
  }, []);

  useEffect(() => {
    if (listaInputs.length > 0) {
      localStorage.setItem("listaInputs", JSON.stringify(listaInputs));
    }
  }, [listaInputs]);

  useEffect(() => {
    const localListaTarefas = localStorage.getItem("listaTarefas");
    if (localListaTarefas) {
      setListaTarefas(JSON.parse(localListaTarefas));
    }
  }, []);

  useEffect(() => {
    if (listaTarefas.length > 0) {
      localStorage.setItem("listaTarefas", JSON.stringify(listaTarefas));
    }
  }, [listaTarefas]);

  return <>
    <input className="border-2 border-black rounded" type="text" value={input} onChange={(e) => setInput(e.target.value)} ></input>
    <button onClick={() => setListaInputs([...listaInputs, input])}>Adicionar</button>
    <h3>Histórico Inputs:</h3>
    <ul>
      {listaInputs.map((value, index) => (
        <li key={index}>{value}</li>
      ))}
    </ul>

    <label className="block mt-5">
      Tem duas opções:
      <select>
        <option value="tecnologias">Tecnologias</option>
        <option value="categorias">Categorias</option>
      </select>
    </label>

    <input className="mt-5 border-2 border-black rounded" type="text" value={inputTarefas}
      onChange={(e) => setInputTarefas(e.target.value)} ></input>
    <button onClick={() => setListaTarefas([...listaTarefas, inputTarefas])}>Adicionar</button>
    <h3>Lista de Tarefas:</h3>
    <ul>
      {listaTarefas.map((value, index) => (
        <li key={index}>{value}</li>
      ))}
    </ul>
  </>
}
