import Image from "next/image";
import Link from "next/link";
import { formatPrice, type Product } from "@/lib/site";

export function ProductCard({ product, priority }: { product: Product; priority?: boolean }) {
  return (
    <Link href={`/shop/${product.slug}`} className="group block space-y-2">
      <div className="relative aspect-[3/4] overflow-hidden rounded bg-neutral-200">
        <Image
          src={product.images[0]}
          alt={product.name}
          fill
          priority={priority}
          sizes="(min-width: 768px) 25vw, 50vw"
          className="object-cover transition-transform duration-700 group-hover:scale-[1.03]"
        />
      </div>
      <h3 className="group-hover:underline">{product.name}</h3>
      <p className="text-sm text-neutral-600">{formatPrice(product.price)}</p>
    </Link>
  );
}

export function ProductGrid({ products }: { products: Product[] }) {
  return (
    <div className="grid grid-cols-2 gap-x-4 gap-y-8 md:grid-cols-4">
      {products.map((p, i) => (
        <ProductCard key={p.slug} product={p} priority={i < 4} />
      ))}
    </div>
  );
}
