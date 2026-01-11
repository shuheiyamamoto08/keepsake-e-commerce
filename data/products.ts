import { Product } from '@/lib/types';

export const products: Product[] = [
  {
    id: 'pen-001',
    name: 'プレミアムボールペン クラシック',
    category: 'ボールペン',
    brand: 'プレミアムペン',
    basePrice: 1200,
    description: '高級感あふれるメタルボディのボールペン。企業の記念品や贈答品に最適です。',
    features: [
      '重厚感のあるメタルボディ',
      '滑らかな書き心地',
      'リフィル交換可能',
      '専用ギフトボックス付き'
    ],
    image: '/images/pen-001.jpg',
    colors: [
      { id: 'silver', name: 'シルバー', hexCode: '#C0C0C0' },
      { id: 'gold', name: 'ゴールド', hexCode: '#FFD700' },
      { id: 'black', name: 'ブラック', hexCode: '#000000' },
      { id: 'blue', name: 'ネイビーブルー', hexCode: '#1E3A8A' }
    ],
    engravingOptions: [
      {
        id: 'laser-body',
        name: 'レーザー刻印（ボディ）',
        position: 'body',
        method: 'laser',
        pricePerUnit: 150,
        maxCharacters: 20,
        availableFonts: ['明朝', 'ゴシック', '筆記体'],
        availableColors: ['シルバー', 'ゴールド']
      },
      {
        id: 'print-clip',
        name: 'プリント印刷（クリップ）',
        position: 'clip',
        method: 'print',
        pricePerUnit: 100,
        maxCharacters: 10,
        availableFonts: ['ゴシック'],
        availableColors: ['ホワイト', 'ブラック']
      }
    ],
    minQuantity: 50,
    maxQuantity: 10000
  },
  {
    id: 'pen-002',
    name: 'エコフレンドリー多機能ペン',
    category: '多機能ペン',
    brand: 'エコペン',
    basePrice: 800,
    description: '環境に配慮した竹素材を使用した多機能ペン。黒・赤ボールペンとシャープペンシルの3in1。',
    features: [
      '竹素材の環境配慮型',
      '黒・赤ボールペン + シャープペンシル',
      '軽量で持ちやすい',
      'リフィル交換可能'
    ],
    image: '/images/pen-002.jpg',
    colors: [
      { id: 'natural', name: 'ナチュラル', hexCode: '#D2B48C' },
      { id: 'dark-brown', name: 'ダークブラウン', hexCode: '#654321' }
    ],
    engravingOptions: [
      {
        id: 'laser-body-eco',
        name: 'レーザー刻印（ボディ）',
        position: 'body',
        method: 'laser',
        pricePerUnit: 120,
        maxCharacters: 15,
        availableFonts: ['ゴシック', '明朝'],
        availableColors: ['ナチュラル']
      }
    ],
    minQuantity: 100,
    maxQuantity: 10000
  },
  {
    id: 'pen-003',
    name: 'ビジネス万年筆 プロフェッショナル',
    category: '万年筆',
    brand: 'プレミアムペン',
    basePrice: 3500,
    description: '格調高い万年筆。重要な契約書やサインに最適な高級筆記具です。',
    features: [
      '14金ペン先',
      '真鍮製ボディ',
      'コンバーター・カートリッジ両用式',
      '高級ギフトボックス・証明書付き'
    ],
    image: '/images/pen-003.jpg',
    colors: [
      { id: 'black-gold', name: 'ブラック/ゴールド', hexCode: '#000000' },
      { id: 'burgundy', name: 'バーガンディ', hexCode: '#800020' },
      { id: 'navy', name: 'ネイビー', hexCode: '#000080' }
    ],
    engravingOptions: [
      {
        id: 'laser-cap',
        name: 'レーザー刻印（キャップ）',
        position: 'cap',
        method: 'laser',
        pricePerUnit: 200,
        maxCharacters: 15,
        availableFonts: ['明朝', '筆記体'],
        availableColors: ['ゴールド', 'シルバー']
      },
      {
        id: 'laser-body-fountain',
        name: 'レーザー刻印（ボディ）',
        position: 'body',
        method: 'laser',
        pricePerUnit: 250,
        maxCharacters: 20,
        availableFonts: ['明朝', '筆記体'],
        availableColors: ['ゴールド', 'シルバー']
      }
    ],
    minQuantity: 30,
    maxQuantity: 5000
  },
  {
    id: 'pen-004',
    name: 'スタイリッシュゲルインクペン',
    category: 'ゲルインクペン',
    brand: 'モダンペン',
    basePrice: 600,
    description: 'なめらかな書き心地のゲルインクペン。カラフルなボディで若い世代にも人気。',
    features: [
      'なめらかなゲルインク',
      '握りやすいグリップ',
      'クリップ付き',
      '豊富なカラーバリエーション'
    ],
    image: '/images/pen-004.jpg',
    colors: [
      { id: 'red', name: 'レッド', hexCode: '#DC2626' },
      { id: 'blue', name: 'ブルー', hexCode: '#2563EB' },
      { id: 'green', name: 'グリーン', hexCode: '#16A34A' },
      { id: 'purple', name: 'パープル', hexCode: '#9333EA' },
      { id: 'orange', name: 'オレンジ', hexCode: '#EA580C' }
    ],
    engravingOptions: [
      {
        id: 'print-body-gel',
        name: 'プリント印刷（ボディ）',
        position: 'body',
        method: 'print',
        pricePerUnit: 80,
        maxCharacters: 12,
        availableFonts: ['ゴシック'],
        availableColors: ['ホワイト', 'ブラック', 'ゴールド']
      }
    ],
    minQuantity: 100,
    maxQuantity: 20000
  },
  {
    id: 'pen-005',
    name: 'タッチペン付きボールペン スマート',
    category: 'タッチペン',
    brand: 'スマートペン',
    basePrice: 900,
    description: 'スマートフォン・タブレット対応のタッチペン付きボールペン。現代のビジネスシーンに最適。',
    features: [
      'タッチペン機能付き',
      'スマートフォン・タブレット対応',
      '滑らかな書き心地',
      'スタイリッシュなデザイン'
    ],
    image: '/images/pen-005.jpg',
    colors: [
      { id: 'silver-black', name: 'シルバー/ブラック', hexCode: '#71717A' },
      { id: 'rose-gold', name: 'ローズゴールド', hexCode: '#E4A3A3' },
      { id: 'space-gray', name: 'スペースグレー', hexCode: '#52525B' }
    ],
    engravingOptions: [
      {
        id: 'laser-body-touch',
        name: 'レーザー刻印（ボディ）',
        position: 'body',
        method: 'laser',
        pricePerUnit: 130,
        maxCharacters: 18,
        availableFonts: ['ゴシック', '明朝'],
        availableColors: ['シルバー', 'ゴールド']
      }
    ],
    minQuantity: 50,
    maxQuantity: 15000
  },
  {
    id: 'pen-006',
    name: 'シャープペンシル プレミアム 0.5mm',
    category: 'シャープペンシル',
    brand: 'プレミアムペン',
    basePrice: 1000,
    description: '精密な製図や細かい文字に適した0.5mmシャープペンシル。学生から社会人まで幅広く使用可能。',
    features: [
      '0.5mm芯',
      '製図用精密機構',
      '金属グリップ',
      '芯硬度表示窓付き'
    ],
    image: '/images/pen-006.jpg',
    colors: [
      { id: 'gunmetal', name: 'ガンメタル', hexCode: '#52525B' },
      { id: 'champagne', name: 'シャンパンゴールド', hexCode: '#F7E7CE' },
      { id: 'black-matte', name: 'ブラックマット', hexCode: '#18181B' }
    ],
    engravingOptions: [
      {
        id: 'laser-grip',
        name: 'レーザー刻印（グリップ部）',
        position: 'body',
        method: 'laser',
        pricePerUnit: 140,
        maxCharacters: 15,
        availableFonts: ['ゴシック', '明朝'],
        availableColors: ['シルバー']
      }
    ],
    minQuantity: 50,
    maxQuantity: 10000
  }
];
