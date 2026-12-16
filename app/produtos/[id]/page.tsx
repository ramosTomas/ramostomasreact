"use client"

import { Suspense } from "react"
import useSWR from "swr"
import { useParams } from "next/navigation"
import Link from "next/link"
import { Product } from "@/models/interfaces"
import ProdutoDetalhe from "@/components/ProdutoDetalhe/ProdutoDetalhe"

export default function Page() {
  return (
    <Suspense fallback={<div>A carregar produto...</div>}>
      <ProdutoPage />
    </Suspense>
  )
}

function ProdutoPage() {
  const params = useParams<{ id: string }>()

  const fetcher = (url: string) => fetch(url).then((res) => res.json())

  const { data: produto, error, isLoading } = useSWR<Product, Error>(
    "https://deisishop.pw.deisi.ulusofona.pt/products/" + params.id,
    fetcher
  )

  if (error) return <div>Erro: {error.message}</div>
  if (isLoading) return <div>A carregar produto...</div>
  if (!produto) return <div>Produto não encontrado.</div>

  return (
    <main className="p-4">
      <Link
        href="/produtos"
        className="inline-block bg-gray-500 text-white rounded-md px-4 py-2 mb-4"
      >
        Voltar à lista
      </Link>

      <ProdutoDetalhe produto={produto} />
    </main>
  )
}