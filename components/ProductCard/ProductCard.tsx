"use client"

import { useRouter } from "next/navigation"
import { Product } from "@/models/interfaces"

const URL_BASE = "https://deisishop.pw.deisi.ulusofona.pt"

interface ProdutoCardProps {
  produto: Product
}

export default function ProdutoCard({ produto }: ProdutoCardProps) {
  const router = useRouter()

  return (
    <div className="flex flex-col items-center">
      <img
        src={URL_BASE + produto.image}
        alt={produto.title}
        width={150}
        height={150}
        className="object-contain"
      />
      <h3 className="font-bold mt-2 text-center">{produto.title}</h3>
      <p>{produto.price} €</p>
      <p className="text-gray-500">{produto.category}</p>
      <button
        onClick={() => router.push(`/produtos/${produto.id}`)}
        className="bg-blue-500 text-white rounded-md px-3 py-1 mt-2"
      >
        +info
      </button>
    </div>
  )
}