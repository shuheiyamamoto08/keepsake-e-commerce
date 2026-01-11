import Link from 'next/link';
import { Product } from '@/lib/types';

interface ProductCardProps {
  product: Product;
}

export default function ProductCard({ product }: ProductCardProps) {
  return (
    <Link href={`/products/${product.id}`}>
      <div className="bg-white rounded-lg shadow-md overflow-hidden hover:shadow-xl transition-shadow duration-300">
        <div className="aspect-square bg-gray-100 flex items-center justify-center">
          <div className="w-32 h-32 flex items-center justify-center">
            <svg className="w-24 h-24 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15.232 5.232l3.536 3.536m-2.036-5.036a2.5 2.5 0 113.536 3.536L6.5 21.036H3v-3.572L16.732 3.732z" />
            </svg>
          </div>
        </div>

        <div className="p-4">
          <div className="text-xs text-gray-500 mb-1">{product.brand}</div>
          <h3 className="font-semibold text-lg mb-2 line-clamp-2">{product.name}</h3>
          <p className="text-sm text-gray-600 mb-3 line-clamp-2">{product.description}</p>

          <div className="flex items-center justify-between">
            <div>
              <span className="text-2xl font-bold text-primary-600">¥{product.basePrice.toLocaleString()}</span>
              <span className="text-sm text-gray-500 ml-1">〜</span>
            </div>
            <div className="text-xs text-gray-500">
              最小ロット: {product.minQuantity}個
            </div>
          </div>

          <div className="mt-3 flex gap-1">
            {product.colors.slice(0, 5).map((color) => (
              <div
                key={color.id}
                className="w-6 h-6 rounded-full border-2 border-gray-300"
                style={{ backgroundColor: color.hexCode }}
                title={color.name}
              />
            ))}
            {product.colors.length > 5 && (
              <div className="w-6 h-6 rounded-full border-2 border-gray-300 bg-gray-200 flex items-center justify-center text-xs">
                +{product.colors.length - 5}
              </div>
            )}
          </div>
        </div>
      </div>
    </Link>
  );
}
