"use client"

import { Span } from 'next/dist/trace';
import React, { useEffect, useState } from 'react'

export default function Contador() {

  const [contagem, setContagem] = useState(0);
  const [listaNumeros, setListaNumeros] = useState<number[]>([]);

  function limites() {
    if (contagem > 10) {
      setContagem(0);
    }
    if (contagem < 0) {
      setContagem(0);
    }
    return contagem;
  }

  function atualizar(novoValor: number) {
    setListaNumeros((listaAnterior) => [...listaAnterior, novoValor]);
  }

  function alterar(novoValor: number) {
    setContagem(novoValor)
    atualizar(novoValor)
  }

  function atualizarCores() {
    if (contagem < 3) {
      return "text-red-500";
    }
    if (contagem < 7) {
      return "text-yellow-500";
    }
    if (contagem <= 10) {
      return "text-blue-500";
    }
  }

  useEffect(() => {
    const ultimoNumero = localStorage.getItem("contagem");
    if (ultimoNumero) {
      setContagem(parseInt(ultimoNumero));
    }
  }, []);

  useEffect(() => {
    if (contagem !== 0) {
      localStorage.setItem("contagem", contagem.toString());
    }
  }, [contagem]);

  useEffect(() => {
    const localListaNumeros = localStorage.getItem("listaNumeros") || "[]";
    setListaNumeros(JSON.parse(localListaNumeros));
  }, []);

  useEffect(() => {
    localStorage.setItem("listaNumeros", JSON.stringify(listaNumeros));
  }, [listaNumeros]);

  return <>
    <h2>A contagem está em: <div className={`${atualizarCores()}`}>{limites()}</div></h2>
    <section className="flex flex-row justify-around mt-2.5">
      <button onClick={() => alterar(contagem + 1)} className="bg-blue-500 text-white px-4 py-2 rounded">+</button>
      <button onClick={() => alterar(contagem - 1)} className="bg-red-500 text-white px-4 py-2 rounded">-</button>
      <button onClick={() => alterar(0)} className="bg-yellow-500 text-white px-4 py-2 rounded">Reset</button>
    </section >

    <h3>Histórico guardado:</h3>
    <ul>
      {listaNumeros.map((numero, index) => (
        <li key={index}>{numero}</li>
      ))}
    </ul>
  </>
}
