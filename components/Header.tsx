import Link from 'next/link';

export default function Header() {
  return (
    <header className="bg-white shadow-sm border-b">
      <nav className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between h-16 items-center">
          <div className="flex items-center">
            <Link href="/" className="text-2xl font-bold text-primary-600">
              筆記具名入れ専門店
            </Link>
          </div>

          <div className="hidden md:flex items-center space-x-8">
            <Link href="/products" className="text-gray-700 hover:text-primary-600 transition">
              商品一覧
            </Link>
            <Link href="/about" className="text-gray-700 hover:text-primary-600 transition">
              当店について
            </Link>
            <Link href="/guide" className="text-gray-700 hover:text-primary-600 transition">
              ご利用ガイド
            </Link>
            <Link href="/cart" className="flex items-center text-gray-700 hover:text-primary-600 transition">
              <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 3h2l.4 2M7 13h10l4-8H5.4M7 13L5.4 5M7 13l-2.293 2.293c-.63.63-.184 1.707.707 1.707H17m0 0a2 2 0 100 4 2 2 0 000-4zm-8 2a2 2 0 11-4 0 2 2 0 014 0z" />
              </svg>
              <span className="ml-1">カート</span>
            </Link>
          </div>
        </div>
      </nav>
    </header>
  );
}
