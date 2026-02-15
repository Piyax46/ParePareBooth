import { useState, useRef, useCallback, useEffect } from 'react'
import html2canvas from 'html2canvas'

// ============ 6 REBUILT THEMES with Layout-Adaptive Stickers ============
const THEMES = [
    {
        id: 'sweet-pink',
        label: 'หวานเจี๊ยบ 💖',
        emoji: '💖',
        colors: { bg: 'linear-gradient(135deg, #FFE4F0 0%, #FFC0D9 50%, #FFDEE9 100%)', text: '#E75A97' },
        frame: 'cute-pink',
        filter: 'soft',
        stickers: [
            '❤️', '💖', '💕', '💗', '💓', '💘', '💝', '🫶', '♥️', '💞', '💟', '❣️',
            '🎀', '🌸', '🌺', '🌷', '💒', '💌', '💍', '👑', '💄', '👄', '💋', '👠',
            '👗', '👛', '🦄', '🧁', '🍰', '🍧', '🍨', '🏩', '🌹', '🩰', '🎠', '🧘‍♀️',
            '🦢', '🐇', '🐈', '🎪', '🎡', '💐', '🪞', '✨', '⭐', '🌟', '🫧', '🪄'
        ],
        defaultStickers: {
            3: [
                { emoji: '🎀', x: '3%', y: '1%', size: 38, rotation: -15 },
                { emoji: '💖', x: '82%', y: '1%', size: 32, rotation: 15 },
                { emoji: '🌸', x: '3%', y: '94%', size: 32, rotation: 10 },
                { emoji: '💕', x: '82%', y: '94%', size: 28, rotation: -10 },
                { emoji: '✨', x: '75%', y: '48%', size: 22, rotation: 0 },
            ],
            4: [
                { emoji: '🎀', x: '3%', y: '1%', size: 36, rotation: -20 },
                { emoji: '💖', x: '80%', y: '1%', size: 30, rotation: 15 },
                { emoji: '🌸', x: '3%', y: '95%', size: 30, rotation: 10 },
                { emoji: '💕', x: '80%', y: '95%', size: 26, rotation: -10 },
                { emoji: '🌷', x: '82%', y: '50%', size: 24, rotation: 20 },
                { emoji: '🫧', x: '5%', y: '50%', size: 20, rotation: 0 },
            ],
            6: [
                { emoji: '🎀', x: '2%', y: '1%', size: 30, rotation: -15 },
                { emoji: '💖', x: '85%', y: '1%', size: 28, rotation: 15 },
                { emoji: '🌸', x: '2%', y: '94%', size: 28, rotation: 10 },
                { emoji: '💕', x: '85%', y: '94%', size: 24, rotation: -10 },
                { emoji: '✨', x: '44%', y: '1%', size: 22, rotation: 0 },
                { emoji: '🌷', x: '44%', y: '94%', size: 22, rotation: 0 },
            ]
        }
    },
    {
        id: 'ocean-cool',
        label: 'โอเชี่ยนคูล 🌊',
        emoji: '🌊',
        colors: { bg: 'linear-gradient(135deg, #E0F7FA 0%, #80DEEA 40%, #B2EBF2 100%)', text: '#00838F' },
        frame: 'neon',
        filter: 'cool',
        stickers: [
            '🌊', '🐬', '🐋', '🦈', '🐠', '🐟', '🐙', '🦑', '🪸', '🐚', '🦀', '🦞',
            '⭐', '🌟', '✨', '💫', '🔆', '☀️', '🌙', '🌈', '🦋', '💎', '🕶️', '🧢',
            '🎸', '🎧', '🥶', '❄️', '🌬️', '💧', '💦', '🧊', '🌌', '🌠', '🎆', '🎇',
            '🚀', '🛸', '🛰️', '🐧', '🏄', '🏖️', '⛵', '🚢', '⚓', '🎵', '🎶', '🪼'
        ],
        defaultStickers: {
            3: [
                { emoji: '🌊', x: '2%', y: '1%', size: 38, rotation: -10 },
                { emoji: '🐬', x: '78%', y: '1%', size: 35, rotation: 15 },
                { emoji: '⭐', x: '5%', y: '94%', size: 30, rotation: 0 },
                { emoji: '🐚', x: '80%', y: '94%', size: 28, rotation: -15 },
                { emoji: '💫', x: '82%', y: '48%', size: 22, rotation: 20 },
            ],
            4: [
                { emoji: '🌊', x: '2%', y: '1%', size: 35, rotation: -10 },
                { emoji: '🐬', x: '80%', y: '1%', size: 32, rotation: 15 },
                { emoji: '🐙', x: '3%', y: '95%', size: 30, rotation: 10 },
                { emoji: '⭐', x: '82%', y: '95%', size: 28, rotation: -10 },
                { emoji: '💧', x: '82%', y: '48%', size: 22, rotation: 0 },
                { emoji: '🪸', x: '3%', y: '48%', size: 24, rotation: -5 },
            ],
            6: [
                { emoji: '🌊', x: '2%', y: '1%', size: 28, rotation: -10 },
                { emoji: '🐬', x: '85%', y: '1%', size: 26, rotation: 15 },
                { emoji: '🐚', x: '2%', y: '94%', size: 26, rotation: 10 },
                { emoji: '⭐', x: '85%', y: '94%', size: 24, rotation: -10 },
                { emoji: '💫', x: '44%', y: '1%', size: 20, rotation: 0 },
                { emoji: '🪼', x: '44%', y: '94%', size: 20, rotation: 0 },
            ]
        }
    },
    {
        id: 'vintage-film',
        label: 'วินเทจ 🎞️',
        emoji: '🎞️',
        colors: { bg: '#F5F0E6', text: '#8B5A2B' },
        frame: 'vintage',
        filter: 'sepia',
        stickers: [
            '📜', '🎞️', '🕰️', '🕯️', '🥀', '🍂', '🍁', '🍄', '☕', '🥨', '🧸', '📻',
            '📺', '📀', '🎻', '🎷', '🎺', '🎹', '🎨', '🎭', '🎪', '🚂', '🚃', '🚲',
            '🌾', '🍞', '🥖', '🥐', '🥯', '🌰', '🐿️', '🦉', '🪵', '🛖', '🪑', '🚪',
            '🗝️', '🏺', '📷', '📸', '🎵', '🎶', '🪆', '🧵', '🪡', '🧶', '📚', '🖋️'
        ],
        defaultStickers: {
            3: [
                { emoji: '🎞️', x: '2%', y: '1%', size: 40, rotation: -30 },
                { emoji: '🍂', x: '80%', y: '1%', size: 32, rotation: 20 },
                { emoji: '☕', x: '3%', y: '94%', size: 32, rotation: 5 },
                { emoji: '🥀', x: '80%', y: '94%', size: 30, rotation: -15 },
            ],
            4: [
                { emoji: '🎞️', x: '1%', y: '1%', size: 38, rotation: -35 },
                { emoji: '🍂', x: '82%', y: '2%', size: 30, rotation: 20 },
                { emoji: '☕', x: '3%', y: '95%', size: 30, rotation: 0 },
                { emoji: '🥀', x: '82%', y: '95%', size: 28, rotation: -15 },
                { emoji: '🕰️', x: '82%', y: '48%', size: 26, rotation: 10 },
            ],
            6: [
                { emoji: '🎞️', x: '1%', y: '1%', size: 30, rotation: -35 },
                { emoji: '🍂', x: '86%', y: '1%', size: 26, rotation: 20 },
                { emoji: '☕', x: '2%', y: '94%', size: 26, rotation: 0 },
                { emoji: '🥀', x: '86%', y: '94%', size: 24, rotation: -15 },
                { emoji: '📷', x: '44%', y: '94%', size: 22, rotation: -10 },
            ]
        }
    },
    {
        id: 'y2k-party',
        label: 'Y2K Party 🎉',
        emoji: '🎉',
        colors: { bg: 'linear-gradient(135deg, #FF9B9B 0%, #FF8DC7 35%, #C89DFF 70%, #8DB8FF 100%)', text: '#FFFFFF' },
        frame: 'kawaii',
        filter: 'vivid',
        stickers: [
            '🎉', '🎊', '🎈', '🎁', '🎵', '🎶', '🎤', '🪩', '🥳', '👑', '💄', '💅',
            '🦄', '👽', '🍾', '🥂', '🍹', '🍸', '🥤', '🍟', '🍔', '🍕', '🌭', '🌮',
            '🍩', '🍪', '🎂', '🍰', '🧁', '🍫', '🍬', '🍭', '👾', '🕹️', '🎮', '🛼',
            '🛹', '🎯', '🎪', '🎨', '💿', '📀', '🔮', '💜', '💙', '💚', '💛', '🧡'
        ],
        defaultStickers: {
            3: [
                { emoji: '🪩', x: '3%', y: '1%', size: 38, rotation: 0 },
                { emoji: '✨', x: '45%', y: '1%', size: 24, rotation: 0 },
                { emoji: '🎤', x: '82%', y: '1%', size: 32, rotation: -15 },
                { emoji: '🦄', x: '3%', y: '93%', size: 35, rotation: 10 },
                { emoji: '🎉', x: '78%', y: '93%', size: 32, rotation: -20 },
            ],
            4: [
                { emoji: '🪩', x: '3%', y: '1%', size: 35, rotation: 0 },
                { emoji: '✨', x: '42%', y: '1%', size: 22, rotation: 0 },
                { emoji: '🎤', x: '80%', y: '1%', size: 30, rotation: -15 },
                { emoji: '🦄', x: '3%', y: '95%', size: 32, rotation: 10 },
                { emoji: '🎉', x: '80%', y: '95%', size: 30, rotation: -20 },
                { emoji: '💿', x: '82%', y: '48%', size: 24, rotation: 15 },
            ],
            6: [
                { emoji: '🪩', x: '2%', y: '1%', size: 28, rotation: 0 },
                { emoji: '🎤', x: '86%', y: '1%', size: 26, rotation: -15 },
                { emoji: '🦄', x: '2%', y: '94%', size: 26, rotation: 10 },
                { emoji: '🎉', x: '86%', y: '94%', size: 24, rotation: -20 },
                { emoji: '✨', x: '44%', y: '1%', size: 20, rotation: 0 },
                { emoji: '💿', x: '44%', y: '94%', size: 20, rotation: 0 },
            ]
        }
    },
    {
        id: 'forest-nature',
        label: 'ธรรมชาติ 🌿',
        emoji: '🌿',
        colors: { bg: 'linear-gradient(135deg, #E8F5E9 0%, #C8E6C9 40%, #A5D6A7 100%)', text: '#2E7D32' },
        frame: 'polaroid',
        filter: 'warm',
        stickers: [
            '🌸', '🌺', '🌷', '🌹', '🌻', '🌼', '💐', '🪻', '🌿', '🍃', '🍀', '🌵',
            '🌴', '🪵', '🍄', '🥦', '🥬', '🌶️', '🌽', '🥕', '🍆', '🥑', '🥝', '🥥',
            '🍇', '🍈', '🍉', '🍊', '🍋', '🍌', '🍍', '🥭', '🍎', '🍏', '🍐', '🐝',
            '🦋', '🐛', '🐞', '🌱', '🪴', '🎋', '🎍', '🐸', '🦎', '🐢', '🌳', '🏕️'
        ],
        defaultStickers: {
            3: [
                { emoji: '🌿', x: '1%', y: '1%', size: 38, rotation: -40 },
                { emoji: '🌿', x: '85%', y: '1%', size: 38, rotation: 40, flip: true },
                { emoji: '🌸', x: '3%', y: '94%', size: 32, rotation: 0 },
                { emoji: '🍀', x: '82%', y: '94%', size: 30, rotation: 15 },
                { emoji: '🦋', x: '80%', y: '48%', size: 24, rotation: -10 },
            ],
            4: [
                { emoji: '🌿', x: '1%', y: '1%', size: 36, rotation: -40 },
                { emoji: '🌿', x: '85%', y: '1%', size: 36, rotation: 40, flip: true },
                { emoji: '🌸', x: '3%', y: '95%', size: 30, rotation: 0 },
                { emoji: '🍀', x: '82%', y: '95%', size: 28, rotation: 15 },
                { emoji: '🦋', x: '82%', y: '48%', size: 22, rotation: -10 },
                { emoji: '🐝', x: '5%', y: '48%', size: 20, rotation: 10 },
            ],
            6: [
                { emoji: '🌿', x: '1%', y: '1%', size: 30, rotation: -40 },
                { emoji: '🌿', x: '88%', y: '1%', size: 30, rotation: 40, flip: true },
                { emoji: '🌸', x: '2%', y: '94%', size: 26, rotation: 0 },
                { emoji: '🍀', x: '86%', y: '94%', size: 24, rotation: 15 },
                { emoji: '🦋', x: '44%', y: '1%', size: 22, rotation: 0 },
                { emoji: '🐝', x: '44%', y: '94%', size: 20, rotation: 0 },
            ]
        }
    },
    {
        id: 'minimal-mono',
        label: 'มินิมอล 🤍',
        emoji: '🤍',
        colors: { bg: '#FFFFFF', text: '#1A1A1A' },
        frame: 'none',
        filter: 'grayscale',
        stickers: [
            '🖤', '🤍', '🎬', '📸', '☕', '☁️', '🎹', '♟️', '🕶️', '🐈‍⬛', '🐼', '🌚',
            '💀', '👻', '👽', '🤖', '👾', '🎼', '🎧', '🎤', '🎞️', '📽️', '📷', '📹',
            '📼', '💿', '📀', '💾', '💻', '📱', '⌚', '🔌', '✒️', '🖊️', '📝', '📖',
            '🏛️', '🗼', '🌃', '🏙️', '🚀', '🛸', '⚡', '💫', '🔲', '🔳', '◼️', '◻️'
        ],
        defaultStickers: {
            3: [
                { emoji: '🤍', x: '42%', y: '94%', size: 28, rotation: 0 },
                { emoji: '🎬', x: '82%', y: '2%', size: 32, rotation: -10 },
            ],
            4: [
                { emoji: '🤍', x: '42%', y: '96%', size: 26, rotation: 0 },
                { emoji: '🎬', x: '82%', y: '1%', size: 30, rotation: -10 },
                { emoji: '📸', x: '3%', y: '1%', size: 28, rotation: 10 },
            ],
            6: [
                { emoji: '🤍', x: '44%', y: '95%', size: 22, rotation: 0 },
                { emoji: '🎬', x: '86%', y: '1%', size: 26, rotation: -10 },
                { emoji: '📸', x: '2%', y: '1%', size: 24, rotation: 10 },
            ]
        }
    }
]

// Consolidate all stickers + extras for Custom mode
const STICKER_CATEGORIES = {
    '❤️ Hearts': ['❤️', '💖', '💕', '💗', '💓', '💘', '💝', '🫶', '♥️', '💞', '💟', '❣️', '💌', '💒', '💍', '💋', '🫧', '🪄'],
    '🐾 Animals': ['🐱', '🐶', '🐰', '🐻', '🐼', '🦊', '🦁', '🐯', '🐨', '🐸', '🦋', '🐝', '🐞', '🐬', '🐙', '🦑', '🐧', '🦢', '🐇', '🦄', '🐈', '🐈‍⬛', '🦎', '🐢', '🐿️', '🦉'],
    '🍰 Food': ['🍰', '🧁', '🍩', '🍪', '🍫', '🍬', '🍭', '🍕', '🍔', '🍟', '🌮', '🌯', '🍣', '🍡', '🧋', '☕', '🥤', '🍹', '🍸', '🥂', '🍾', '🥐', '🥨', '🍞', '🍓', '🍑'],
    '🌸 Nature': ['🌸', '🌺', '🌷', '🌹', '🌻', '🌼', '💐', '🪻', '🌿', '🍃', '🍀', '🌵', '🌴', '🌳', '🍂', '🍁', '🍄', '🌱', '🪴', '🎋', '🌾', '🥀', '🪵', '🌊', '☀️', '🌙'],
    '🎉 Party': ['🎉', '🎊', '🎈', '🎁', '🎵', '🎶', '🎤', '🪩', '🥳', '🎮', '🕹️', '🛼', '🛹', '🎯', '🎪', '🎨', '💿', '📀', '🔮', '🎸', '🎧', '🎹', '🎷', '🎺', '🎻', '🎭'],
    '😊 Faces': ['😊', '😍', '🥰', '😘', '🤗', '😎', '🥳', '😇', '🤩', '😜', '🤪', '😋', '🤭', '🫣', '🥹', '😏', '👻', '👽', '🤖', '👾', '💀', '🤡', '🥶', '😈'],
    '✨ Decor': ['✨', '⭐', '🌟', '💫', '🔆', '🌈', '💎', '👑', '🎀', '🎗️', '🏵️', '🪽', '🦢', '🌠', '🎆', '🎇', '🫧', '🪄', '💝', '📸', '🎬', '🎞️'],
    '👗 Fashion': ['👑', '💄', '👄', '💋', '👠', '👗', '👛', '👜', '🕶️', '🧢', '💅', '👰', '🩰', '💍', '⌚', '🧣', '🧤', '👒', '🎭', '🪞'],
}

const ALL_STICKERS = Object.values(STICKER_CATEGORIES).flat()

// Background Options (20+)
const BACKGROUNDS = [
    { id: 'white', value: '#FFFFFF', label: 'White' },
    { id: 'black', value: '#1A1A1A', label: 'Black' },
    { id: 'cream', value: '#FFF8F0', label: 'Cream' },
    { id: 'lavender', value: '#E8E0F0', label: 'Lavender' },
    { id: 'blush', value: '#FFE4E1', label: 'Blush' },
    { id: 'sky', value: '#E3F2FD', label: 'Sky' },
    { id: 'mint', value: '#E0F2F1', label: 'Mint' },
    { id: 'lemon', value: '#FFFDE7', label: 'Lemon' },
    { id: 'peach', value: '#FFECD2', label: 'Peach' },
    { id: 'lilac', value: '#E1BEE7', label: 'Lilac' },
    { id: 'coral-s', value: '#FFCDD2', label: 'Coral' },
    { id: 'sage', value: '#DCEDC8', label: 'Sage' },
    { id: 'pink-grad', value: 'linear-gradient(135deg, #FFE4F0 0%, #FFC0D9 100%)', label: 'Pink Grad' },
    { id: 'blue-grad', value: 'linear-gradient(135deg, #E4F0FF 0%, #B8D8FF 100%)', label: 'Blue Grad' },
    { id: 'green-grad', value: 'linear-gradient(135deg, #E8F5E9 0%, #A5D6A7 100%)', label: 'Green Grad' },
    { id: 'sunset-gr', value: 'linear-gradient(135deg, #FF9B9B, #FF8DC7, #C89DFF)', label: 'Sunset' },
    { id: 'ocean-gr', value: 'linear-gradient(135deg, #E0F7FA 0%, #80DEEA 100%)', label: 'Ocean' },
    { id: 'golden-gr', value: 'linear-gradient(135deg, #FFF8E1 0%, #FFD54F 100%)', label: 'Golden' },
    { id: 'aurora', value: 'linear-gradient(135deg, #E8F5E9 0%, #B2EBF2 50%, #E1BEE7 100%)', label: 'Aurora' },
    { id: 'rose-gold', value: 'linear-gradient(135deg, #F5E6E0 0%, #D4A89A 100%)', label: 'Rose Gold' },
    { id: 'midnight', value: 'linear-gradient(135deg, #1a1a2e 0%, #16213e 50%, #0f3460 100%)', label: 'Midnight' },
    { id: 'cotton-candy', value: 'linear-gradient(135deg, #FFDEE9 0%, #B5FFFC 100%)', label: 'Cotton Candy' },
]

// Frame Options (10+)
const FRAMES = [
    { id: 'none', label: 'No Frame', icon: '⬜' },
    { id: 'white', label: 'Classic White', icon: '🤍' },
    { id: 'black', label: 'Bold Black', icon: '🖤' },
    { id: 'cute-pink', label: 'Cute Pink', icon: '💗' },
    { id: 'cute-purple', label: 'Cute Purple', icon: '💜' },
    { id: 'neon', label: 'Neon Glow', icon: '💡' },
    { id: 'vintage', label: 'Vintage Film', icon: '🎞️' },
    { id: 'kawaii', label: 'Kawaii Pop', icon: '🌈' },
    { id: 'polaroid', label: 'Polaroid', icon: '📸' },
    { id: 'pastel', label: 'Pastel Dream', icon: '🧁' },
    { id: 'film', label: 'Film Strip', icon: '🎬' },
    { id: 'sparkle', label: 'Sparkle Gold', icon: '✨' },
]

// Enhanced Filter System (25+)
const FILTERS = {
    'none': { style: 'none', label: 'Original ✨' },
    'soft': { style: 'brightness(1.08) contrast(0.92) saturate(0.9)', label: 'Soft 🌸' },
    'warm': { style: 'sepia(0.3) saturate(1.4) brightness(1.05)', label: 'Warm ☀️' },
    'cool': { style: 'saturate(0.8) brightness(1.05) hue-rotate(20deg)', label: 'Cool ❄️' },
    'vivid': { style: 'saturate(1.8) contrast(1.1)', label: 'Vivid 🌈' },
    'dreamy': { style: 'brightness(1.1) contrast(0.9) saturate(1.2)', label: 'Dreamy ☁️' },
    'pink': { style: 'saturate(1.3) hue-rotate(-10deg) brightness(1.05)', label: 'Pink 🎀' },
    'grayscale': { style: 'grayscale(1)', label: 'B&W 🎬' },
    'noir': { style: 'grayscale(1) contrast(1.2) brightness(0.9)', label: 'Noir 🖤' },
    'sepia': { style: 'sepia(0.8)', label: 'Sepia 🎞️' },
    'vintage': { style: 'sepia(0.4) contrast(1.1) brightness(0.95)', label: 'Vintage ⏳' },
    'retro': { style: 'sepia(0.5) hue-rotate(-15deg) saturate(1.5)', label: 'Retro 📼' },
    'summer': { style: 'saturate(1.4) hue-rotate(-10deg) brightness(1.1)', label: 'Summer 🌻' },
    'winter': { style: 'saturate(0.5) brightness(1.1) hue-rotate(10deg)', label: 'Winter 🧊' },
    'fade': { style: 'brightness(1.1) contrast(0.8) saturate(0.8)', label: 'Fade 🌫️' },
    'pop': { style: 'saturate(2) contrast(1.3) brightness(1.05)', label: 'Pop 🍭' },
    'dramatic': { style: 'brightness(0.9) contrast(1.2) saturate(1.1)', label: 'Dramatic 🎭' },
    'matte': { style: 'contrast(0.9) brightness(1.1)', label: 'Matte 🎨' },
    'golden': { style: 'sepia(0.4) saturate(1.5) brightness(1.05)', label: 'Golden 🏆' },
    'emerald': { style: 'saturate(1.2) hue-rotate(45deg) brightness(0.95)', label: 'Emerald 🌿' },
    'sunset': { style: 'sepia(0.3) hue-rotate(-20deg) saturate(1.6) brightness(1.05)', label: 'Sunset 🌅' },
    'frost': { style: 'saturate(0.5) brightness(1.15) hue-rotate(15deg)', label: 'Frost 🥶' },
    'lomo': { style: 'contrast(1.4) saturate(1.6) brightness(0.95)', label: 'Lomo 📷' },
    'cyberpunk': { style: 'saturate(1.5) hue-rotate(280deg) contrast(1.2) brightness(0.95)', label: 'Cyber 👾' },
    'pastel': { style: 'brightness(1.15) saturate(0.7) contrast(0.85)', label: 'Pastel 🧁' },
    'mono': { style: 'grayscale(1) brightness(1.1)', label: 'Mono ⬜' },
    'film': { style: 'sepia(0.2) saturate(1.3) contrast(1.15) brightness(0.95)', label: 'Film 🎥' },
}

export default function DecoratePage({ photos, photoCount, onComplete, onBack }) {
    const [mode, setMode] = useState('themes') // 'themes' | 'custom'
    const [activeThemeId, setActiveThemeId] = useState('sweet-pink')
    const [activeStickerCat, setActiveStickerCat] = useState(Object.keys(STICKER_CATEGORIES)[0])

    // Custom settings state
    const [customConfig, setCustomConfig] = useState({
        bg: THEMES[0].colors.bg,
        frame: THEMES[0].frame,
        filter: THEMES[0].filter
    })

    const [placedStickers, setPlacedStickers] = useState([])
    const [dragging, setDragging] = useState(null)
    const [selectedStickerId, setSelectedStickerId] = useState(null)
    const stripRef = useRef(null)
    const [isExporting, setIsExporting] = useState(false)

    // Derived current configuration
    const currentConfig = mode === 'themes'
        ? (() => {
            const theme = THEMES.find(t => t.id === activeThemeId) || THEMES[0]
            return {
                bg: theme.colors.bg,
                frame: theme.frame,
                filter: theme.filter,
                stickers: theme.stickers
            }
        })()
        : {
            bg: customConfig.bg,
            frame: customConfig.frame,
            filter: customConfig.filter,
            stickers: STICKER_CATEGORIES[activeStickerCat] || ALL_STICKERS
        }

    // Get layout key for theme stickers
    const layoutKey = photoCount === 3 ? 3 : photoCount === 6 ? 6 : 4

    // Initialize with default theme stickers
    useEffect(() => {
        const defaultTheme = THEMES.find(t => t.id === activeThemeId) || THEMES[0]
        applyThemeStickers(defaultTheme)
        // eslint-disable-next-line react-hooks/exhaustive-deps
    }, [])

    const applyThemeStickers = (theme) => {
        const stickerSet = theme.defaultStickers?.[layoutKey] || theme.defaultStickers?.[4] || []
        const newStickers = stickerSet.map(ds => ({
            id: Date.now() + Math.random(),
            emoji: ds.emoji,
            x: ds.x,
            y: ds.y,
            size: ds.size,
            rotation: ds.rotation,
            flip: ds.flip
        }))
        setPlacedStickers(newStickers)
    }

    const handleThemeSelect = (themeId) => {
        setActiveThemeId(themeId)
        setMode('themes')
        const newTheme = THEMES.find(t => t.id === themeId)
        if (newTheme) {
            applyThemeStickers(newTheme)
            setCustomConfig({
                bg: newTheme.colors.bg,
                frame: newTheme.frame,
                filter: newTheme.filter
            })
        }
    }

    const updateCustomConfig = (key, value) => {
        setCustomConfig(prev => ({ ...prev, [key]: value }))
        if (mode !== 'custom') setMode('custom')
    }

    // Sticker operations
    const addSticker = useCallback((emoji) => {
        const id = Date.now() + Math.random()
        setPlacedStickers(prev => [...prev, {
            id, emoji, x: '50%', y: '50%', size: 40, rotation: 0
        }])
        setSelectedStickerId(id)
    }, [])
    const removeSticker = useCallback((id) => {
        setPlacedStickers(prev => prev.filter(s => s.id !== id))
        if (selectedStickerId === id) setSelectedStickerId(null)
    }, [selectedStickerId])
    const selectSticker = useCallback((id, e) => {
        e.stopPropagation(); setSelectedStickerId(id)
    }, [])

    // Drag logic
    const handleMouseDown = useCallback((e, stickerId) => {
        if (e.target.classList.contains('remove-sticker')) return
        e.preventDefault(); e.stopPropagation(); setSelectedStickerId(stickerId)
        const rect = e.currentTarget.getBoundingClientRect()
        setDragging({
            id: stickerId, startX: e.clientX, startY: e.clientY,
            initialLeft: e.currentTarget.offsetLeft, initialTop: e.currentTarget.offsetTop,
            offsetX: e.clientX - rect.left, offsetY: e.clientY - rect.top
        })
    }, [])
    const handleMouseMove = useCallback((e) => {
        if (!dragging || !stripRef.current) return
        const deltaX = e.clientX - dragging.startX
        const deltaY = e.clientY - dragging.startY
        setPlacedStickers(prev => prev.map(s => s.id === dragging.id ? { ...s, x: dragging.initialLeft + deltaX, y: dragging.initialTop + deltaY } : s))
    }, [dragging])
    const handleMouseUp = useCallback(() => setDragging(null), [])
    const handleTouchStart = useCallback((e, stickerId) => {
        if (e.target.classList.contains('remove-sticker')) return
        const touch = e.touches[0]
        const rect = e.currentTarget.getBoundingClientRect()
        setSelectedStickerId(stickerId)
        setDragging({
            id: stickerId, startX: touch.clientX, startY: touch.clientY,
            initialLeft: e.currentTarget.offsetLeft, initialTop: e.currentTarget.offsetTop,
            offsetX: touch.clientX - rect.left, offsetY: touch.clientY - rect.top, isTouch: true
        })
    }, [])
    const handleTouchMove = useCallback((e) => {
        if (!dragging || !stripRef.current) return; e.preventDefault()
        const touch = e.touches[0]
        const deltaX = touch.clientX - dragging.startX
        const deltaY = touch.clientY - dragging.startY
        setPlacedStickers(prev => prev.map(s => s.id === dragging.id ? { ...s, x: dragging.initialLeft + deltaX, y: dragging.initialTop + deltaY } : s))
    }, [dragging])

    // Export logic
    const exportStrip = useCallback(async () => {
        if (!stripRef.current) return
        setIsExporting(true); setSelectedStickerId(null)
        try {
            await new Promise(r => setTimeout(r, 200))
            const originalElement = stripRef.current
            const clone = originalElement.cloneNode(true)
            clone.style.position = 'fixed'
            clone.style.top = '-9999px'
            clone.style.left = '-9999px'
            clone.style.transform = 'none'
            clone.style.maxHeight = 'none'
            clone.style.overflow = 'visible'

            // Set consistent widths for export based on layout
            let stripWidth, photoWidth
            if (photoCount === 3) {
                stripWidth = '272px'
                photoWidth = '240px'
            } else if (photoCount === 4) {
                stripWidth = '300px'
                photoWidth = '130px'
            } else if (photoCount === 6) {
                stripWidth = '300px'
                photoWidth = '130px'
            } else {
                stripWidth = '252px'
                photoWidth = '220px'
            }

            clone.style.width = stripWidth
            clone.style.minWidth = stripWidth
            clone.style.maxWidth = stripWidth
            clone.style.height = 'auto'
            clone.style.display = 'block'
            clone.style.margin = '0'
            clone.style.padding = '16px'

            // Apply grid layout on cloned .photo-strip-inner for 4 and 6 photo modes
            // (the clone loses the parent .strip-layout-X class that drives grid CSS)
            const clonedInner = clone.querySelector('.photo-strip-inner')
            if (clonedInner && (photoCount === 4 || photoCount === 6)) {
                clonedInner.style.display = 'grid'
                clonedInner.style.gridTemplateColumns = '1fr 1fr'
                clonedInner.style.gap = '5px'
            }

            // Ensure photos inside use the correct export widths
            const clonedPhotos = clone.querySelectorAll('.strip-photo')
            clonedPhotos.forEach(p => {
                p.style.width = photoWidth
                p.style.aspectRatio = 'unset'
            })

            // Keep images at natural proportions
            const imgs = clone.querySelectorAll('.strip-photo img')
            imgs.forEach(img => {
                img.style.width = '100%'
                img.style.height = 'auto'
                img.style.objectFit = 'unset'
                img.style.aspectRatio = 'unset'
            })

            document.body.appendChild(clone)

            const canvas = await html2canvas(clone, {
                backgroundColor: null, scale: 3, useCORS: true, allowTaint: true, logging: false, imageTimeout: 15000
            })
            document.body.removeChild(clone)
            onComplete(canvas.toDataURL('image/png', 1.0))
        } catch (err) {
            console.error('Export error:', err); alert('เกิดข้อผิดพลาดในการบันทึก')
        } finally { setIsExporting(false) }
    }, [onComplete, photoCount])

    return (
        <div
            className="decorate-layout"
            onMouseMove={handleMouseMove} onMouseUp={handleMouseUp}
            onTouchMove={handleTouchMove} onTouchEnd={handleMouseUp}
            onClick={() => setSelectedStickerId(null)}
        >
            {/* Left: Preview */}
            <div className={`strip-preview-container strip-layout-${photoCount}`}>
                <div className={`frame-${currentConfig.frame}`}>
                    <div
                        className="photo-strip"
                        ref={stripRef}
                        style={{ background: currentConfig.bg }}
                        onClick={(e) => e.stopPropagation()}
                    >
                        <div className="photo-strip-inner">
                            {photos.map((photo, i) => (
                                <div key={i} className="strip-photo">
                                    <img
                                        src={photo} alt={`Photo ${i + 1}`}
                                        style={{ filter: FILTERS[currentConfig.filter]?.style || 'none' }}
                                        crossOrigin="anonymous"
                                    />
                                </div>
                            ))}
                        </div>
                        {placedStickers.map(sticker => (
                            <div
                                key={sticker.id}
                                className={`placed-sticker ${selectedStickerId === sticker.id ? 'selected' : ''}`}
                                style={{
                                    left: sticker.x, top: sticker.y, fontSize: `${sticker.size}px`,
                                    transform: `rotate(${sticker.rotation}deg) scaleX(${sticker.flip ? -1 : 1})`
                                }}
                                onMouseDown={(e) => handleMouseDown(e, sticker.id)}
                                onTouchStart={(e) => handleTouchStart(e, sticker.id)}
                                onClick={(e) => selectSticker(sticker.id, e)}
                            >
                                {sticker.emoji}
                                {selectedStickerId === sticker.id && (
                                    <button className="remove-sticker" onClick={(e) => { e.stopPropagation(); removeSticker(sticker.id) }}>✕</button>
                                )}
                            </div>
                        ))}
                    </div>
                </div>
            </div>

            {/* Right: Panel */}
            <div className="decoration-panel">
                <div style={{ padding: '0 4px' }}>
                    {/* Mode Toggles */}
                    <div className="decorate-mode-toggle">
                        <button
                            className={`mode-toggle-btn ${mode === 'themes' ? 'active' : ''}`}
                            onClick={() => setMode('themes')}
                        >
                            🎨 ธีมสำเร็จรูป
                        </button>
                        <button
                            className={`mode-toggle-btn ${mode === 'custom' ? 'active' : ''}`}
                            onClick={() => { setMode('custom'); setCustomConfig({ bg: currentConfig.bg, frame: currentConfig.frame, filter: currentConfig.filter }) }}
                        >
                            🛠️ ปรับแต่งเอง
                        </button>
                    </div>

                    {mode === 'themes' ? (
                        <>
                            <h3 className="section-label">เลือกธีม (THEMES)</h3>
                            <div className="themes-grid-new">
                                {THEMES.map(theme => (
                                    <div
                                        key={theme.id}
                                        className={`theme-card-new ${activeThemeId === theme.id ? 'active' : ''}`}
                                        onClick={() => handleThemeSelect(theme.id)}
                                    >
                                        <div className="theme-card-emoji">{theme.emoji}</div>
                                        <div className="theme-card-label">{theme.label.split(' ')[0]}</div>
                                    </div>
                                ))}
                            </div>
                        </>
                    ) : (
                        <div className="custom-controls-panel">
                            {/* Backgrounds */}
                            <h3 className="section-label">พื้นหลัง (BACKGROUND)</h3>
                            <div className="color-options" style={{ marginBottom: '14px' }}>
                                {BACKGROUNDS.map(bg => (
                                    <div
                                        key={bg.id}
                                        className={`color-swatch ${customConfig.bg === bg.value ? 'active' : ''}`}
                                        style={{ background: bg.value }}
                                        onClick={() => updateCustomConfig('bg', bg.value)}
                                        title={bg.label}
                                    />
                                ))}
                            </div>

                            {/* Frames */}
                            <h3 className="section-label">กรอบ (FRAME)</h3>
                            <div className="frame-scroll-row">
                                {FRAMES.map(f => (
                                    <button
                                        key={f.id}
                                        className={`frame-chip ${customConfig.frame === f.id ? 'active' : ''}`}
                                        onClick={() => updateCustomConfig('frame', f.id)}
                                    >
                                        <span>{f.icon}</span> {f.label}
                                    </button>
                                ))}
                            </div>

                            {/* Filters */}
                            <h3 className="section-label">ฟิลเตอร์ (FILTER)</h3>
                            <div className="filter-scroll-row">
                                {Object.keys(FILTERS).map(fKey => (
                                    <button
                                        key={fKey}
                                        className={`filter-thumb ${customConfig.filter === fKey ? 'active' : ''}`}
                                        onClick={() => updateCustomConfig('filter', fKey)}
                                    >
                                        <div className="filter-thumb-img">
                                            <img
                                                src={photos?.[0] || ''}
                                                alt={FILTERS[fKey].label}
                                                style={{ filter: FILTERS[fKey].style }}
                                            />
                                        </div>
                                        <span className="filter-thumb-label">{FILTERS[fKey].label}</span>
                                    </button>
                                ))}
                            </div>
                        </div>
                    )}

                    {/* Sticker Section - Always visible */}
                    <h3 className="section-label">เพิ่มสติกเกอร์ (STICKERS)</h3>

                    {/* Sticker Category Tabs */}
                    {mode === 'custom' && (
                        <div className="sticker-cat-tabs">
                            {Object.keys(STICKER_CATEGORIES).map(cat => (
                                <button
                                    key={cat}
                                    className={`sticker-cat-btn ${activeStickerCat === cat ? 'active' : ''}`}
                                    onClick={() => setActiveStickerCat(cat)}
                                >
                                    {cat}
                                </button>
                            ))}
                        </div>
                    )}

                    <div className="stickers-grid" style={{
                        background: 'rgba(255,255,255,0.5)', padding: '10px', borderRadius: '12px',
                        marginBottom: '14px', gridTemplateColumns: 'repeat(6, 1fr)', maxHeight: '22vh', overflowY: 'auto'
                    }}>
                        {(mode === 'custom' ? (STICKER_CATEGORIES[activeStickerCat] || ALL_STICKERS) : currentConfig.stickers).map((emoji, i) => (
                            <div key={i} className="sticker-item" onClick={() => addSticker(emoji)}>{emoji}</div>
                        ))}
                    </div>

                    {/* Action buttons */}
                    <div style={{ display: 'flex', gap: '8px' }}>
                        <button className="btn btn-outline" onClick={onBack} style={{ flex: 1, padding: '12px' }}>📷 ถ่ายใหม่</button>
                        <button className="btn btn-primary" onClick={exportStrip} disabled={isExporting} style={{ flex: 2, padding: '12px' }}>
                            {isExporting ? '⏳ กำลังบันทึก...' : '💾 บันทึกรูป'}
                        </button>
                    </div>
                </div>
            </div>
        </div>
    )
}
