'use client';

import { useState, use } from 'react';
import { products } from '@/data/products';
import { Color, EngravingOption } from '@/lib/types';
import EngravingSimulator from '@/components/EngravingSimulator';
import QuoteCalculator from '@/components/QuoteCalculator';

export default function ProductDetailPage({ params }: { params: Promise<{ id: string }> }) {
  const resolvedParams = use(params);
  const product = products.find(p => p.id === resolvedParams.id);

  const [selectedColor, setSelectedColor] = useState<Color | null>(null);
  const [quantity, setQuantity] = useState<number>(product?.minQuantity || 50);
  const [selectedEngraving, setSelectedEngraving] = useState<EngravingOption | null>(null);
  const [engravingText, setEngravingText] = useState<string>('');
  const [engravingFont, setEngravingFont] = useState<string>('');
  const [engravingColor, setEngravingColor] = useState<string>('');

  if (!product) {
    return (
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="text-center">
          <h1 className="text-2xl font-bold text-gray-800">商品が見つかりませんでした</h1>
        </div>
      </div>
    );
  }

  const handleQuantityChange = (value: number) => {
    const newQuantity = Math.max(product.minQuantity, Math.min(product.maxQuantity, value));
    setQuantity(newQuantity);
  };

  const handleEngravingSelect = (option: EngravingOption) => {
    setSelectedEngraving(option);
    if (option.availableFonts.length > 0) {
      setEngravingFont(option.availableFonts[0]);
    }
    if (option.availableColors.length > 0) {
      setEngravingColor(option.availableColors[0]);
    }
  };

  const calculateTotal = () => {
    let total = product.basePrice * quantity;
    if (selectedEngraving && engravingText) {
      total += selectedEngraving.pricePerUnit * quantity;
    }
    return total;
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
        {/* Left Column - Product Image and Simulator */}
        <div>
          <div className="bg-gray-100 rounded-lg aspect-square flex items-center justify-center mb-6">
            {selectedEngraving && engravingText ? (
              <EngravingSimulator
                productName={product.name}
                engravingText={engravingText}
                font={engravingFont}
                color={engravingColor}
                position={selectedEngraving.position}
                selectedColor={selectedColor}
              />
            ) : (
              <div className="w-64 h-64 flex items-center justify-center">
                <svg className="w-48 h-48 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15.232 5.232l3.536 3.536m-2.036-5.036a2.5 2.5 0 113.536 3.536L6.5 21.036H3v-3.572L16.732 3.732z" />
                </svg>
              </div>
            )}
          </div>

          <div className="bg-blue-50 border border-blue-200 rounded-lg p-4">
            <h3 className="font-semibold text-blue-900 mb-2">シミュレーター機能</h3>
            <p className="text-sm text-blue-800">
              名入れオプションと文字を入力すると、上のプレビューで仕上がりイメージを確認できます。
            </p>
          </div>
        </div>

        {/* Right Column - Product Details */}
        <div>
          <div className="mb-2 text-sm text-gray-500">{product.brand}</div>
          <h1 className="text-3xl font-bold mb-4">{product.name}</h1>

          <div className="mb-6">
            <div className="flex items-baseline gap-2">
              <span className="text-4xl font-bold text-primary-600">¥{product.basePrice.toLocaleString()}</span>
              <span className="text-gray-500">/ 個</span>
            </div>
            <p className="text-sm text-gray-500 mt-1">
              最小ロット: {product.minQuantity}個 / 最大: {product.maxQuantity}個
            </p>
          </div>

          <div className="border-t border-b border-gray-200 py-6 mb-6">
            <h2 className="font-semibold mb-3">商品説明</h2>
            <p className="text-gray-700 mb-4">{product.description}</p>

            <h3 className="font-semibold mb-2">特徴</h3>
            <ul className="space-y-2">
              {product.features.map((feature, index) => (
                <li key={index} className="flex items-start">
                  <svg className="w-5 h-5 text-green-500 mr-2 mt-0.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                  </svg>
                  <span className="text-gray-700">{feature}</span>
                </li>
              ))}
            </ul>
          </div>

          {/* Color Selection */}
          <div className="mb-6">
            <h3 className="font-semibold mb-3">カラー選択</h3>
            <div className="flex flex-wrap gap-3">
              {product.colors.map((color) => (
                <button
                  key={color.id}
                  onClick={() => setSelectedColor(color)}
                  className={`flex items-center gap-2 px-4 py-2 rounded-lg border-2 transition ${
                    selectedColor?.id === color.id
                      ? 'border-primary-600 bg-primary-50'
                      : 'border-gray-300 hover:border-gray-400'
                  }`}
                >
                  <div
                    className="w-6 h-6 rounded-full border border-gray-300"
                    style={{ backgroundColor: color.hexCode }}
                  />
                  <span className="text-sm">{color.name}</span>
                </button>
              ))}
            </div>
          </div>

          {/* Quantity */}
          <div className="mb-6">
            <h3 className="font-semibold mb-3">数量</h3>
            <div className="flex items-center gap-4">
              <button
                onClick={() => handleQuantityChange(quantity - 10)}
                className="w-10 h-10 rounded-lg border border-gray-300 hover:bg-gray-100 transition"
              >
                -
              </button>
              <input
                type="number"
                value={quantity}
                onChange={(e) => handleQuantityChange(parseInt(e.target.value) || product.minQuantity)}
                className="w-32 px-4 py-2 border border-gray-300 rounded-lg text-center"
                min={product.minQuantity}
                max={product.maxQuantity}
              />
              <button
                onClick={() => handleQuantityChange(quantity + 10)}
                className="w-10 h-10 rounded-lg border border-gray-300 hover:bg-gray-100 transition"
              >
                +
              </button>
            </div>
          </div>

          {/* Engraving Options */}
          <div className="mb-6">
            <h3 className="font-semibold mb-3">名入れオプション</h3>
            <div className="space-y-3">
              {product.engravingOptions.map((option) => (
                <button
                  key={option.id}
                  onClick={() => handleEngravingSelect(option)}
                  className={`w-full text-left px-4 py-3 rounded-lg border-2 transition ${
                    selectedEngraving?.id === option.id
                      ? 'border-primary-600 bg-primary-50'
                      : 'border-gray-300 hover:border-gray-400'
                  }`}
                >
                  <div className="flex justify-between items-start">
                    <div>
                      <div className="font-medium">{option.name}</div>
                      <div className="text-sm text-gray-500">
                        最大{option.maxCharacters}文字 / {option.position === 'body' ? 'ボディ' : option.position === 'cap' ? 'キャップ' : 'クリップ'}
                      </div>
                    </div>
                    <div className="text-primary-600 font-semibold">
                      +¥{option.pricePerUnit}
                    </div>
                  </div>
                </button>
              ))}
            </div>
          </div>

          {/* Engraving Text Input */}
          {selectedEngraving && (
            <div className="mb-6 p-4 bg-gray-50 rounded-lg">
              <h3 className="font-semibold mb-3">名入れ内容</h3>

              <div className="mb-4">
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  名入れ文字（最大{selectedEngraving.maxCharacters}文字）
                </label>
                <input
                  type="text"
                  value={engravingText}
                  onChange={(e) => setEngravingText(e.target.value.slice(0, selectedEngraving.maxCharacters))}
                  placeholder="例: 株式会社〇〇"
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg"
                  maxLength={selectedEngraving.maxCharacters}
                />
                <p className="text-xs text-gray-500 mt-1">
                  {engravingText.length} / {selectedEngraving.maxCharacters}文字
                </p>
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">フォント</label>
                  <select
                    value={engravingFont}
                    onChange={(e) => setEngravingFont(e.target.value)}
                    className="w-full px-4 py-2 border border-gray-300 rounded-lg"
                  >
                    {selectedEngraving.availableFonts.map((font) => (
                      <option key={font} value={font}>{font}</option>
                    ))}
                  </select>
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">色</label>
                  <select
                    value={engravingColor}
                    onChange={(e) => setEngravingColor(e.target.value)}
                    className="w-full px-4 py-2 border border-gray-300 rounded-lg"
                  >
                    {selectedEngraving.availableColors.map((color) => (
                      <option key={color} value={color}>{color}</option>
                    ))}
                  </select>
                </div>
              </div>
            </div>
          )}

          {/* Quote Calculator */}
          <QuoteCalculator
            basePrice={product.basePrice}
            quantity={quantity}
            engravingOption={selectedEngraving}
            hasEngravingText={!!engravingText}
          />

          {/* Add to Cart Button */}
          <button
            disabled={!selectedColor}
            className="w-full bg-primary-600 text-white py-4 rounded-lg font-semibold hover:bg-primary-700 transition disabled:bg-gray-300 disabled:cursor-not-allowed"
          >
            {selectedColor ? 'カートに追加' : 'カラーを選択してください'}
          </button>
        </div>
      </div>
    </div>
  );
}
