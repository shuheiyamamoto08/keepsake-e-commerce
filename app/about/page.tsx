export default function AboutPage() {
  return (
    <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
      <h1 className="text-4xl font-bold mb-8">当店について</h1>

      <div className="prose max-w-none">
        <div className="bg-white rounded-lg shadow-md p-8 mb-8">
          <h2 className="text-2xl font-semibold mb-4">筆記具名入れ専門店へようこそ</h2>
          <p className="text-gray-700 mb-4">
            私たちは、企業様や一般のお客様向けに、高品質な筆記具への名入れサービスを提供しております。
            創業以来、数多くの企業様の記念品製作をお手伝いしてまいりました。
          </p>
          <p className="text-gray-700">
            最新のレーザー刻印技術と熟練の職人技術により、美しく長持ちする名入れを実現しています。
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-8">
          <div className="bg-white rounded-lg shadow-md p-6">
            <h3 className="text-xl font-semibold mb-3">高品質な商品</h3>
            <p className="text-gray-700">
              国内外の有名ブランドから厳選した高品質な筆記具のみを取り扱っています。
              贈答品として恥ずかしくない、確かな品質をお約束します。
            </p>
          </div>

          <div className="bg-white rounded-lg shadow-md p-6">
            <h3 className="text-xl font-semibold mb-3">最新の技術</h3>
            <p className="text-gray-700">
              最新のレーザー刻印機を使用し、精密で美しい名入れを実現。
              シミュレーターで事前に仕上がりイメージを確認できます。
            </p>
          </div>

          <div className="bg-white rounded-lg shadow-md p-6">
            <h3 className="text-xl font-semibold mb-3">短納期対応</h3>
            <p className="text-gray-700">
              効率的な生産体制により、通常7〜14営業日での納品が可能です。
              お急ぎの場合もご相談ください。
            </p>
          </div>

          <div className="bg-white rounded-lg shadow-md p-6">
            <h3 className="text-xl font-semibold mb-3">丁寧なサポート</h3>
            <p className="text-gray-700">
              ご注文から納品まで、専任スタッフが丁寧にサポート。
              デザイン校正も無料で対応いたします。
            </p>
          </div>
        </div>

        <div className="bg-primary-50 rounded-lg p-8">
          <h2 className="text-2xl font-semibold mb-4">お取引実績</h2>
          <ul className="space-y-2 text-gray-700">
            <li>• 大手企業様の周年記念品</li>
            <li>• 各種イベントのノベルティ</li>
            <li>• 卒業記念品・創立記念品</li>
            <li>• 個人のお客様への贈答品</li>
          </ul>
        </div>
      </div>
    </div>
  );
}
