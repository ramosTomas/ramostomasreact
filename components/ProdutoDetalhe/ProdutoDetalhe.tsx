import { Product, Rating } from "@/models/interfaces"

interface ProdutoDetalheProps {
  produto: Product
}

export default function ProdutoDetalhe({ produto }: ProdutoDetalheProps) {
  return (
    <article className="mx-auto my-4 max-w-md p-6 bg-white rounded-xl shadow">
      <img
        src={"https://deisishop.pw.deisi.ulusofona.pt" + produto.image}
        alt={produto.title}
        width={250}
        height={250}
        className="mx-auto object-contain"
      />
      <h2 className="mt-4 text-2xl font-bold">{produto.title}</h2>
      <p className="mt-2 text-xl font-semibold">{produto.price} €</p>
      <p className="mt-1 text-gray-500">{produto.category}</p>
      <p className="mt-4">{produto.description}</p>
      <p className="mt-4 text-sm text-gray-600">
        Avaliação: {produto.rating.rate} ({produto.rating.count} avaliações)
      </p>
    </article>
  )
}