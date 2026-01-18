
import { Category, Product } from './types';

export const CATEGORIES: Category[] = [
  {
    id: 'game-pass',
    name: '⚔️ GAME PASS',
    description: 'Dark Blade, Mastery, Money e outros upgrades essenciais.',
    coverImage: '',
    icon: '⚔️',
    themeColor: '#0ea5e9'
  },
  {
    id: 'mythic-inv',
    name: '✨ FRUTAS MÍTICAS INV',
    description: 'Frutas físicas no inventário e pacotes de míticas aleatórias.',
    coverImage: '',
    icon: '✨',
    themeColor: '#a855f7'
  },
  {
    id: 'v4-races',
    name: '🔱 CONTAS V4 FULL',
    description: 'Contas com raças despertadas no máximo prontas para o PvP.',
    coverImage: '',
    icon: '🔱',
    themeColor: '#ff003c'
  },
  {
    id: 'max-level',
    name: '🏆 CONTAS LV MAX',
    description: 'Contas nível máximo com God Human e itens fundamentais.',
    coverImage: '',
    icon: '🏆',
    themeColor: '#ffd700'
  }
];

export const PRODUCTS: Product[] = [
  // GAME PASS
  { id: 'GP-DRK', name: '🌑 DARK BLADE', price: 'R$ 59,00', categoryId: 'game-pass' },
  { id: 'GP-MST', name: '📜 2x MASTERY', price: 'R$ 22,50', categoryId: 'game-pass' },
  { id: 'GP-MON', name: '💰 2x MONEY', price: 'R$ 22,50', categoryId: 'game-pass' },
  { id: 'GP-SLT', name: '📦 +1 SLOT', price: 'R$ 19,90', categoryId: 'game-pass' },
  { id: 'GP-FST', name: '🚤 BARCO RÁPIDO', price: 'R$ 18,90', categoryId: 'game-pass' },
  { id: 'GP-DRP', name: '🍀 2x DROP', price: 'R$ 18,90', categoryId: 'game-pass' },

  // FRUTAS MÍTICAS (INVENTÁRIO)
  { id: 'INV-TRX', name: '🦖 T-REX INV', price: 'R$ 5,50', categoryId: 'mythic-inv' },
  { id: 'INV-DGH', name: '🍩 DOUGH INV', price: 'R$ 6,50', categoryId: 'mythic-inv' },
  { id: 'INV-YET', name: '❄️ YETI INV', price: 'R$ 12,50', categoryId: 'mythic-inv' },
  { id: 'INV-GAS', name: '🌫️ GÁS INV', price: 'R$ 11,50', categoryId: 'mythic-inv' },
  { id: 'INV-TIG', name: '🐯 TIGER INV', price: 'R$ 12,50', categoryId: 'mythic-inv' },
  { id: 'INV-WLF', name: '🐺 WOLF INV', price: 'R$ 30,00', categoryId: 'mythic-inv' },
  { id: 'INV-DWEST', name: '🐉 DRAGON WEST', price: 'R$ 110,00', categoryId: 'mythic-inv' },
  { id: 'INV-DEAST', name: '🐲 DRAGON EAST', price: 'R$ 120,00', categoryId: 'mythic-inv' },
  { id: 'INV-1M', name: '💎 1x MÍTICA INV', price: 'R$ 3,75', categoryId: 'mythic-inv' },
  { id: 'INV-2M', name: '💎 2x MÍTICA INV', price: 'R$ 7,50', categoryId: 'mythic-inv' },
  { id: 'INV-3M', name: '💎 3x MÍTICAS INV', price: 'R$ 9,00', categoryId: 'mythic-inv' },
  { id: 'INV-4M', name: '💎 4x MÍTICAS INV', price: 'R$ 15,00', categoryId: 'mythic-inv' },
  { id: 'INV-5M', name: '💎 5x MÍTICAS INV', price: 'R$ 18,00', categoryId: 'mythic-inv' },
  { id: 'INV-6M', name: '💎 6x MÍTICAS INV', price: 'R$ 22,50', categoryId: 'mythic-inv' },
  { id: 'INV-TKT', name: '❓ Outras Frutas', price: 'Abrir Ticket', categoryId: 'mythic-inv' },

  // CONTAS V4
  { id: 'V4-DRC', name: '🐉 DRACO V4 FULL', price: 'R$ 40,00', categoryId: 'v4-races' },
  { id: 'V4-CYB', name: '🤖 CYBORG V4 FULL', price: 'R$ 37,00', categoryId: 'v4-races' },
  { id: 'V4-GHL', name: '🧛 GHOUL V4 FULL', price: 'R$ 27,00', categoryId: 'v4-races' },
  { id: 'V4-SHK', name: '🦈 SHARK V4 FULL', price: 'R$ 20,00', categoryId: 'v4-races' },
  { id: 'V4-SKY', name: '☁️ SKY V4 FULL', price: 'R$ 19,00', categoryId: 'v4-races' },
  { id: 'V4-RND', name: '🎲 V4 FULL RANDOM', price: 'R$ 13,00', categoryId: 'v4-races' },
  { id: 'V4-CMB', name: '🔥 V4 FULL / 6 V4 (Combo)', price: 'R$ 53,00', categoryId: 'v4-races' },

  // CONTAS LV MAX
  { id: 'MAX-GSG', name: '🎸 GOD + SG', price: 'R$ 4,50', categoryId: 'max-level' },
  { id: 'MAX-GMX', name: '🥇 GOD + MAX', price: 'R$ 2,25', categoryId: 'max-level' },
  { id: 'MAX-MLE', name: '👊 MAX + MEELE', price: 'R$ 2,00', categoryId: 'max-level' }
];
