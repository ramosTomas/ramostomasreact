"use client"

import React, { useState, useEffect } from "react"
import useSWR from "swr"
import { Product } from "@/models/interfaces"
import ProductCard from "@/components/ProductCard/ProductCard"

export default function page() {

  const [pesquisa, setPesquisa] = useState("");
  const [ordem, setOrdem] = useState("nomeAsc")

  useEffect(() => {
    const localPesquisa = localStorage.getItem("pesquisa") || ""
    setPesquisa(JSON.parse(localPesquisa))
  }, [])

  useEffect(() => {
    localStorage.setItem("pesquisa", JSON.stringify(pesquisa))
  }, [pesquisa])

  const fetcher = (url: string) => fetch(url).then(res => res.json())
  const { data: produtos, error, isLoading } = useSWR<Product[], Error>("https://deisishop.pw.deisi.ulusofona.pt/products", fetcher)

  if (error) return <div>Erro</div>
  if (isLoading) return <div>A carregar Produtos</div>
  if (!produtos) return <div>Não existem Produtos</div>

  return <>
    <h2 className={"inline"}>Pesquisa:</h2>
    <input type="text" onChange={(event) => setPesquisa(event.target.value)} />
    <h2 className={"inline"}>Ordem:</h2>
    <select value={ordem} onChange={(event) => setOrdem(event.target.value)}>
      <option value="nomeAsc">Nome (A-Z)</option>
      <option value="nomeDesc">Nome (Z-A)</option>
      <option value="precoAsc">Preço (crescente)</option>
      <option value="precoDesc">Preço (decrescente)</option>
    </select>
    <ul>{produtos.filter((produto) =>
      produto.title.toLowerCase().includes(pesquisa.toLowerCase())
    )
      .sort((a, b) => {
        if (ordem === "nomeAsc") return a.title.localeCompare(b.title)
        if (ordem === "nomeDesc") return b.title.localeCompare(a.title)
        if (ordem === "precoAsc") return Number(a.price) - Number(b.price)
        return Number(b.price) - Number(a.price)
      })
      .map((produto) => (
        <ProductCard key={produto.id} produto={produto} />
      ))}</ul>
  </>
}