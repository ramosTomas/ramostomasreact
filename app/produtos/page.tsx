"use client"

import React, { useState, useEffect } from "react"
import useSWR from "swr"
import { Product } from "@/models/interfaces"
import ProductCard from "@/components/ProductCard/ProductCard"

export default function page() {

  const [pesquisa, setPesquisa] = useState("");
  const [ordem, setOrdem] = useState("nomeAsc")
  const [cart, setCart] = useState<Product[]>([])
  const [estudante, setEstudante] = useState<boolean>(false)
  const [cupao, setCupao] = useState<string>("")
  const [nome, setNome] = useState<string>("")
  const [mensagem, setMensagem] = useState<string>("")

  useEffect(() => {
    const localPesquisa = localStorage.getItem("pesquisa")
    if (localPesquisa !== null)
      setPesquisa(localPesquisa)
  }, [])

  useEffect(() => {
    localStorage.setItem("pesquisa", pesquisa)
  }, [pesquisa])

  useEffect(() => {
    const localCart = localStorage.getItem("cart")
    if (localCart !== null)
      setCart(JSON.parse(localCart))
  }, [])

  useEffect(() => {
    localStorage.setItem("cart", JSON.stringify(cart))
  }, [cart])

  const fetcher = (url: string) => fetch(url).then(res => res.json())
  const { data: produtos, error, isLoading } = useSWR<Product[], Error>("https://deisishop.pw.deisi.ulusofona.pt/products", fetcher)

  function adicionarAoCart(produto: Product) {
    setCart((anterior) => [...anterior, produto])
  }

  function removerDoCart(index: number) {
    setCart((anterior) => anterior.filter((_, i) => i !== index))
  }

  const buy = () => {
    fetch("https://deisishop.pw.deisi.ulusofona.pt/buy", {
      method: "POST",
      body: JSON.stringify({
        products: cart.map((product) => product.id),
        name: nome,
        student: estudante,
        coupon: cupao,
      }),
      headers: {
        "Content-Type": "application/json",
      },
    })
      .then((response) => {
        return response.json()
      })
      .then((dados) => {
        setMensagem(`${dados.message} Total com desconto: ${dados.totalCost} € (ref. ${dados.reference})`)
        setCart([])
      })
      .catch(() => {
        console.log("error ao comprar")
      })
  }

  const total = cart.reduce((soma, produto) => soma + Number(produto.price), 0)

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
        <ProductCard key={produto.id} produto={produto} onAdicionar={adicionarAoCart} />
      ))}</ul>

    <h2>Carrinho:</h2>
    <ul>{cart.map((produto, index) => (
      <ProductCard key={index} produto={produto} onRemover={() => removerDoCart(index)} />
    ))}</ul>

    <p className="font-bold">Total: {total.toFixed(2)} €</p>

    <label>
      <input
        type="checkbox"
        checked={estudante}
        onChange={(event) => setEstudante(event.target.checked)}
      />
      Estudante DEISI
    </label>

    <input
      type="text"
      value={cupao}
      onChange={(event) => setCupao(event.target.value)}
      placeholder="Cupão de desconto"
    />

    <input
      type="text"
      value={nome}
      onChange={(event) => setNome(event.target.value)}
      placeholder="Nome"
    />

    <button onClick={buy} className="bg-green-600 text-white rounded-md px-4 py-2">
      Comprar
    </button>

    {mensagem && <p>{mensagem}</p>}
  </>
}