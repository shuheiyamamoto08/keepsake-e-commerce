import Link from 'next/link';

export default function CheckoutCompletePage() {
  return (
    <div className="max-w-2xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
      <div className="text-center">
        <div className="mb-6">
          <div className="w-20 h-20 bg-green-100 rounded-full flex items-center justify-center mx-auto">
            <svg className="w-12 h-12 text-green-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
            </svg>
          </div>
        </div>

        <h1 className="text-3xl font-bold mb-4">ご注文ありがとうございます</h1>

        <p className="text-gray-600 mb-8">
          ご注文を承りました。<br />
          ご登録のメールアドレスに確認メールをお送りいたしました。
        </p>

        <div className="bg-gray-50 rounded-lg p-6 mb-8 text-left">
          <h2 className="font-semibold mb-4">今後の流れ</h2>

          <div className="space-y-4">
            <div className="flex">
              <div className="flex-shrink-0 w-8 h-8 bg-primary-600 text-white rounded-full flex items-center justify-center font-semibold">
                1
              </div>
              <div className="ml-4">
                <div className="font-medium">デザイン校正の送付</div>
                <div className="text-sm text-gray-600">2〜3営業日以内にデザイン校正をメールでお送りいたします</div>
              </div>
            </div>

            <div className="flex">
              <div className="flex-shrink-0 w-8 h-8 bg-primary-600 text-white rounded-full flex items-center justify-center font-semibold">
                2
              </div>
              <div className="ml-4">
                <div className="font-medium">校正確認</div>
                <div className="text-sm text-gray-600">デザインをご確認いただき、問題なければ製作を開始いたします</div>
              </div>
            </div>

            <div className="flex">
              <div className="flex-shrink-0 w-8 h-8 bg-primary-600 text-white rounded-full flex items-center justify-center font-semibold">
                3
              </div>
              <div className="ml-4">
                <div className="font-medium">製作・発送</div>
                <div className="text-sm text-gray-600">校正承認後、7〜10営業日で製作し発送いたします</div>
              </div>
            </div>
          </div>
        </div>

        <div className="space-y-3">
          <Link
            href="/"
            className="block w-full bg-primary-600 text-white py-3 rounded-lg font-semibold hover:bg-primary-700 transition"
          >
            トップページへ
          </Link>

          <Link
            href="/products"
            className="block w-full bg-gray-200 text-gray-700 py-3 rounded-lg font-semibold hover:bg-gray-300 transition"
          >
            他の商品を見る
          </Link>
        </div>

        <div className="mt-8 p-4 bg-blue-50 border border-blue-200 rounded-lg text-sm text-blue-800">
          ご不明な点がございましたら、お気軽にお問い合わせください。<br />
          お問い合わせ: info@example.com / 03-1234-5678
        </div>
      </div>
    </div>
  );
}
