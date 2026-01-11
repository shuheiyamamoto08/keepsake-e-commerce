export default function Footer() {
  return (
    <footer className="bg-gray-900 text-white mt-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          <div>
            <h3 className="text-lg font-semibold mb-4">筆記具名入れ専門店</h3>
            <p className="text-gray-400 text-sm">
              企業様向け・一般向けの高品質な名入れ筆記具を豊富に取り揃えております。
            </p>
          </div>

          <div>
            <h4 className="text-sm font-semibold mb-4 uppercase">商品カテゴリー</h4>
            <ul className="space-y-2 text-sm text-gray-400">
              <li><a href="#" className="hover:text-white transition">ボールペン</a></li>
              <li><a href="#" className="hover:text-white transition">万年筆</a></li>
              <li><a href="#" className="hover:text-white transition">シャープペンシル</a></li>
              <li><a href="#" className="hover:text-white transition">多機能ペン</a></li>
            </ul>
          </div>

          <div>
            <h4 className="text-sm font-semibold mb-4 uppercase">サポート</h4>
            <ul className="space-y-2 text-sm text-gray-400">
              <li><a href="#" className="hover:text-white transition">よくある質問</a></li>
              <li><a href="#" className="hover:text-white transition">ご注文方法</a></li>
              <li><a href="#" className="hover:text-white transition">配送について</a></li>
              <li><a href="#" className="hover:text-white transition">お問い合わせ</a></li>
            </ul>
          </div>

          <div>
            <h4 className="text-sm font-semibold mb-4 uppercase">会社情報</h4>
            <ul className="space-y-2 text-sm text-gray-400">
              <li><a href="#" className="hover:text-white transition">会社概要</a></li>
              <li><a href="#" className="hover:text-white transition">特定商取引法</a></li>
              <li><a href="#" className="hover:text-white transition">プライバシーポリシー</a></li>
            </ul>
          </div>
        </div>

        <div className="border-t border-gray-800 mt-8 pt-8 text-center text-sm text-gray-400">
          <p>&copy; 2024 筆記具名入れ専門店. All rights reserved.</p>
        </div>
      </div>
    </footer>
  );
}
