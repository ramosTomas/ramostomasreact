"use client"

import useSWR from "swr"
import { useParams, useRouter } from "next/navigation"
import { Product } from "@/models/interfaces"
import ProdutoDetalhe from "@/components/ProdutoDetalhe/ProdutoDetalhe"

export default function Page() {
  const router = useRouter()
  const params = useParams<{ id: string }>()
  const id = params.id

  const fetcher = (url: string) => fetch(url).then((res) => res.json())

  const { data: produto, error, isLoading } = useSWR<Product, Error>(
    "https://deisishop.pw.deisi.ulusofona.pt/products/" + id,
    fetcher
  )

  if (isLoading) return <div>A carregar produto...</div>
  if (error) return <div>Erro: {error.message}</div>
  if (!produto) return <div>Produto não encontrado.</div>

  return (
    <main className="p-4">
      <button
        onClick={() => router.push("/produtos")}
        className="bg-gray-500 text-white rounded-md px-4 py-2 mb-4"
      >
        Voltar à lista
      </button>

      <ProdutoDetalhe produto={produto} />
    </main>
  )
}