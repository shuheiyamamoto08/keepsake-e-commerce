export default function GuidePage() {
  return (
    <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
      <h1 className="text-4xl font-bold mb-8">ご利用ガイド</h1>

      <div className="space-y-8">
        <div className="bg-white rounded-lg shadow-md p-8">
          <h2 className="text-2xl font-semibold mb-6">ご注文の流れ</h2>

          <div className="space-y-6">
            <div className="flex gap-4">
              <div className="flex-shrink-0 w-12 h-12 bg-primary-600 text-white rounded-full flex items-center justify-center font-bold text-xl">
                1
              </div>
              <div>
                <h3 className="text-lg font-semibold mb-2">商品を選ぶ</h3>
                <p className="text-gray-700">
                  商品一覧から、お好みの筆記具をお選びください。
                  カテゴリーで絞り込みも可能です。
                </p>
              </div>
            </div>

            <div className="flex gap-4">
              <div className="flex-shrink-0 w-12 h-12 bg-primary-600 text-white rounded-full flex items-center justify-center font-bold text-xl">
                2
              </div>
              <div>
                <h3 className="text-lg font-semibold mb-2">カスタマイズ</h3>
                <p className="text-gray-700">
                  カラー、数量、名入れ内容を選択します。
                  シミュレーターで仕上がりイメージを確認できます。
                </p>
              </div>
            </div>

            <div className="flex gap-4">
              <div className="flex-shrink-0 w-12 h-12 bg-primary-600 text-white rounded-full flex items-center justify-center font-bold text-xl">
                3
              </div>
              <div>
                <h3 className="text-lg font-semibold mb-2">見積もり確認</h3>
                <p className="text-gray-700">
                  自動計算された見積もりをご確認ください。
                  見積書としてダウンロードも可能です。
                </p>
              </div>
            </div>

            <div className="flex gap-4">
              <div className="flex-shrink-0 w-12 h-12 bg-primary-600 text-white rounded-full flex items-center justify-center font-bold text-xl">
                4
              </div>
              <div>
                <h3 className="text-lg font-semibold mb-2">ご注文</h3>
                <p className="text-gray-700">
                  お客様情報とお支払い方法を入力して、ご注文を確定します。
                </p>
              </div>
            </div>

            <div className="flex gap-4">
              <div className="flex-shrink-0 w-12 h-12 bg-primary-600 text-white rounded-full flex items-center justify-center font-bold text-xl">
                5
              </div>
              <div>
                <h3 className="text-lg font-semibold mb-2">デザイン校正</h3>
                <p className="text-gray-700">
                  2〜3営業日以内にデザイン校正をメールでお送りします。
                  ご確認いただき、問題なければ製作開始です。
                </p>
              </div>
            </div>

            <div className="flex gap-4">
              <div className="flex-shrink-0 w-12 h-12 bg-primary-600 text-white rounded-full flex items-center justify-center font-bold text-xl">
                6
              </div>
              <div>
                <h3 className="text-lg font-semibold mb-2">製作・発送</h3>
                <p className="text-gray-700">
                  校正承認後、7〜10営業日で製作し、ご指定の住所へ発送いたします。
                </p>
              </div>
            </div>
          </div>
        </div>

        <div className="bg-white rounded-lg shadow-md p-8">
          <h2 className="text-2xl font-semibold mb-6">お支払い方法</h2>

          <div className="space-y-4">
            <div>
              <h3 className="font-semibold text-lg mb-2">請求書払い（銀行振込）</h3>
              <p className="text-gray-700">
                商品発送後、請求書を郵送いたします。
                請求書記載の銀行口座へ、指定期日までにお振込ください。
              </p>
            </div>

            <div>
              <h3 className="font-semibold text-lg mb-2">クレジットカード決済</h3>
              <p className="text-gray-700">
                VISA、MasterCard、JCB、American Express がご利用いただけます。
              </p>
            </div>

            <div>
              <h3 className="font-semibold text-lg mb-2">銀行振込（前払い）</h3>
              <p className="text-gray-700">
                ご注文後、指定の銀行口座へお振込ください。
                ご入金確認後、製作を開始いたします。
              </p>
            </div>
          </div>
        </div>

        <div className="bg-white rounded-lg shadow-md p-8">
          <h2 className="text-2xl font-semibold mb-6">配送について</h2>

          <div className="space-y-3 text-gray-700">
            <p>
              <strong>配送業者:</strong> ヤマト運輸、佐川急便など
            </p>
            <p>
              <strong>配送料:</strong> 全国一律 880円（税込）<br />
              ※ 10万円以上のご注文で送料無料
            </p>
            <p>
              <strong>納期:</strong> 校正承認後、7〜10営業日
            </p>
          </div>
        </div>

        <div className="bg-yellow-50 border border-yellow-200 rounded-lg p-6">
          <h2 className="text-xl font-semibold mb-4 text-yellow-900">注意事項</h2>
          <ul className="space-y-2 text-yellow-800 text-sm">
            <li>• デザイン校正承認後の変更・キャンセルはできません</li>
            <li>• 名入れ商品は特注品のため、返品・交換はお受けできません</li>
            <li>• 製作開始後の納期変更はできかねます</li>
            <li>• 最小ロット数未満のご注文はお受けできません</li>
          </ul>
        </div>
      </div>
    </div>
  );
}
