'use client';

import { useState } from 'react';
import Link from 'next/link';
import { products } from '@/data/products';

export default function CartPage() {
  // Demo cart items
  const [cartItems] = useState([
    {
      product: products[0],
      quantity: 100,
      selectedColor: products[0].colors[0],
      engraving: {
        option: products[0].engravingOptions[0],
        text: '株式会社サンプル',
        font: '明朝',
        color: 'ゴールド',
      },
    },
  ]);

  const calculateSubtotal = () => {
    return cartItems.reduce((total, item) => {
      let itemTotal = item.product.basePrice * item.quantity;
      if (item.engraving) {
        itemTotal += item.engraving.option.pricePerUnit * item.quantity;
      }
      return total + itemTotal;
    }, 0);
  };

  const subtotal = calculateSubtotal();
  const tax = Math.floor(subtotal * 0.1);
  const total = subtotal + tax;

  if (cartItems.length === 0) {
    return (
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <h1 className="text-3xl font-bold mb-8">ショッピングカート</h1>
        <div className="text-center py-12">
          <svg className="w-24 h-24 mx-auto text-gray-400 mb-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 3h2l.4 2M7 13h10l4-8H5.4M7 13L5.4 5M7 13l-2.293 2.293c-.63.63-.184 1.707.707 1.707H17m0 0a2 2 0 100 4 2 2 0 000-4zm-8 2a2 2 0 11-4 0 2 2 0 014 0z" />
          </svg>
          <p className="text-gray-500 text-lg mb-6">カートに商品がありません</p>
          <Link
            href="/products"
            className="inline-block bg-primary-600 text-white px-8 py-3 rounded-lg font-semibold hover:bg-primary-700 transition"
          >
            商品を見る
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
      <h1 className="text-3xl font-bold mb-8">ショッピングカート</h1>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Cart Items */}
        <div className="lg:col-span-2">
          <div className="space-y-4">
            {cartItems.map((item, index) => (
              <div key={index} className="bg-white rounded-lg shadow-md p-6">
                <div className="flex gap-6">
                  <div className="w-24 h-24 bg-gray-100 rounded-lg flex items-center justify-center flex-shrink-0">
                    <svg className="w-16 h-16 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15.232 5.232l3.536 3.536m-2.036-5.036a2.5 2.5 0 113.536 3.536L6.5 21.036H3v-3.572L16.732 3.732z" />
                    </svg>
                  </div>

                  <div className="flex-1">
                    <h3 className="font-semibold text-lg mb-2">{item.product.name}</h3>

                    <div className="space-y-1 text-sm text-gray-600">
                      <div className="flex items-center gap-2">
                        <span className="font-medium">カラー:</span>
                        <div
                          className="w-4 h-4 rounded-full border"
                          style={{ backgroundColor: item.selectedColor.hexCode }}
                        />
                        <span>{item.selectedColor.name}</span>
                      </div>

                      <div>
                        <span className="font-medium">数量:</span> {item.quantity}個
                      </div>

                      {item.engraving && (
                        <>
                          <div>
                            <span className="font-medium">名入れ:</span> {item.engraving.option.name}
                          </div>
                          <div>
                            <span className="font-medium">名入れ文字:</span> {item.engraving.text}
                          </div>
                          <div>
                            <span className="font-medium">フォント:</span> {item.engraving.font} / {item.engraving.color}
                          </div>
                        </>
                      )}
                    </div>

                    <div className="mt-4 flex items-center justify-between">
                      <div className="text-lg font-semibold text-primary-600">
                        ¥{((item.product.basePrice + (item.engraving?.option.pricePerUnit || 0)) * item.quantity).toLocaleString()}
                      </div>

                      <button className="text-red-600 hover:text-red-700 text-sm font-medium">
                        削除
                      </button>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>

          <div className="mt-6">
            <Link
              href="/products"
              className="text-primary-600 hover:text-primary-700 font-medium inline-flex items-center"
            >
              <svg className="w-5 h-5 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
              </svg>
              買い物を続ける
            </Link>
          </div>
        </div>

        {/* Order Summary */}
        <div className="lg:col-span-1">
          <div className="bg-gray-50 rounded-lg p-6 sticky top-6">
            <h2 className="text-xl font-semibold mb-4">ご注文内容</h2>

            <div className="space-y-3 mb-6">
              <div className="flex justify-between text-gray-700">
                <span>小計</span>
                <span>¥{subtotal.toLocaleString()}</span>
              </div>

              <div className="flex justify-between text-gray-700">
                <span>消費税（10%）</span>
                <span>¥{tax.toLocaleString()}</span>
              </div>

              <div className="border-t-2 border-gray-300 pt-3">
                <div className="flex justify-between text-xl font-bold text-primary-600">
                  <span>合計</span>
                  <span>¥{total.toLocaleString()}</span>
                </div>
              </div>
            </div>

            <Link
              href="/checkout"
              className="block w-full bg-primary-600 text-white text-center py-3 rounded-lg font-semibold hover:bg-primary-700 transition mb-3"
            >
              ご注文手続きへ
            </Link>

            <div className="mt-6 p-4 bg-blue-50 border border-blue-200 rounded-lg">
              <h3 className="font-semibold text-blue-900 text-sm mb-2">お見積書の発行</h3>
              <p className="text-xs text-blue-800 mb-3">
                このまま見積書として保存できます
              </p>
              <button className="w-full bg-white border border-blue-300 text-blue-700 py-2 rounded text-sm font-medium hover:bg-blue-50 transition">
                見積書をダウンロード
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
