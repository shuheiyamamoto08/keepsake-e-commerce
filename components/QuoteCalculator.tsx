'use client';

import { EngravingOption } from '@/lib/types';

interface QuoteCalculatorProps {
  basePrice: number;
  quantity: number;
  engravingOption: EngravingOption | null;
  hasEngravingText: boolean;
}

export default function QuoteCalculator({
  basePrice,
  quantity,
  engravingOption,
  hasEngravingText,
}: QuoteCalculatorProps) {
  const subtotal = basePrice * quantity;
  const engravingCost = engravingOption && hasEngravingText
    ? engravingOption.pricePerUnit * quantity
    : 0;
  const total = subtotal + engravingCost;
  const tax = Math.floor(total * 0.1);
  const totalWithTax = total + tax;

  // Calculate estimated delivery (7-14 business days)
  const today = new Date();
  const minDelivery = new Date(today);
  minDelivery.setDate(today.getDate() + 7);
  const maxDelivery = new Date(today);
  maxDelivery.setDate(today.getDate() + 14);

  const formatDate = (date: Date) => {
    return `${date.getMonth() + 1}月${date.getDate()}日`;
  };

  return (
    <div className="bg-gray-50 rounded-lg p-6 mb-6">
      <h3 className="text-xl font-semibold mb-4">お見積もり</h3>

      <div className="space-y-3">
        <div className="flex justify-between text-gray-700">
          <span>商品単価</span>
          <span>¥{basePrice.toLocaleString()} × {quantity}個</span>
        </div>

        <div className="flex justify-between text-gray-700">
          <span>商品小計</span>
          <span>¥{subtotal.toLocaleString()}</span>
        </div>

        {engravingOption && hasEngravingText && (
          <>
            <div className="flex justify-between text-gray-700">
              <span>名入れ単価</span>
              <span>¥{engravingOption.pricePerUnit.toLocaleString()} × {quantity}個</span>
            </div>

            <div className="flex justify-between text-gray-700">
              <span>名入れ小計</span>
              <span>¥{engravingCost.toLocaleString()}</span>
            </div>
          </>
        )}

        <div className="border-t border-gray-300 pt-3">
          <div className="flex justify-between text-gray-700">
            <span>小計</span>
            <span>¥{total.toLocaleString()}</span>
          </div>

          <div className="flex justify-between text-gray-700">
            <span>消費税（10%）</span>
            <span>¥{tax.toLocaleString()}</span>
          </div>
        </div>

        <div className="border-t-2 border-gray-400 pt-3">
          <div className="flex justify-between text-xl font-bold text-primary-600">
            <span>合計金額</span>
            <span>¥{totalWithTax.toLocaleString()}</span>
          </div>
        </div>

        <div className="mt-4 p-3 bg-blue-50 rounded-lg">
          <div className="text-sm text-gray-700">
            <div className="font-semibold mb-1">お届け予定</div>
            <div>
              {formatDate(minDelivery)} 〜 {formatDate(maxDelivery)}
            </div>
            <div className="text-xs text-gray-500 mt-1">
              ※営業日換算での目安です
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
