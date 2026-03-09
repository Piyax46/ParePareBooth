import { useState } from 'react'

const layouts = [
    {
        count: 3,
        label: '3 Photos',
        desc: 'Classic trio',
        icon: '📸',
        grid: { columns: '1fr', rows: 3 }
    },
    {
        count: 4,
        label: '4 Photos',
        desc: 'Perfect strip',
        icon: '🎞️',
        grid: { columns: '1fr', rows: 4 }
    },
    {
        count: 6,
        label: '6 Photos',
        desc: 'Full story',
        icon: '🎬',
        grid: { columns: '1fr 1fr', rows: 3 }
    }
]

export default function HomePage({ onStart }) {
    const [selected, setSelected] = useState(4)
    const [hovered, setHovered] = useState(null)

    return (
        <div className="home-page" style={{ justifyContent: 'flex-start', paddingTop: '24px', minHeight: 'auto', gap: '0' }}>
            {/* Compact Hero */}
            <div className="hero-section" style={{ marginBottom: '24px' }}>
                <h1 className="hero-title" style={{ fontSize: 'clamp(2rem, 6vw, 3.2rem)', marginBottom: '10px' }}>
                    📸 Pare Pare Booth
                </h1>
                <p className="hero-subtitle" style={{
                    fontSize: 'clamp(0.88rem, 2.5vw, 1.1rem)',
                    lineHeight: '1.5',
                    margin: '0 auto',
                    maxWidth: '420px'
                }}>
                    สร้างรูปถ่ายน่ารักๆ กับเพื่อนของคุณ! ✨<br />
                    <span style={{ fontSize: '0.82rem', opacity: 0.7 }}>
                        พร้อมฟิลเตอร์กล้องฟิล์ม Kodak, Fujifilm & more 🎞️
                    </span>
                </p>
            </div>

            {/* Layout Selection */}
            <div className="layouts-section" style={{ width: '100%', maxWidth: '600px' }}>
                <h2 style={{
                    fontSize: 'clamp(1rem, 3vw, 1.3rem)',
                    marginBottom: '14px',
                    textAlign: 'center',
                    fontFamily: "'Fredoka One', cursive",
                    color: 'var(--pink-dark)'
                }}>
                    เลือกจำนวนรูปถ่าย 🎀
                </h2>

                {/* Layout cards */}
                <div className="layouts-grid" style={{
                    marginBottom: '24px',
                    padding: '0 8px'
                }}>
                    {layouts.map((layout) => (
                        <div
                            key={layout.count}
                            className={`layout-card ${selected === layout.count ? 'active' : ''}`}
                            onClick={() => setSelected(layout.count)}
                            onMouseEnter={() => setHovered(layout.count)}
                            onMouseLeave={() => setHovered(null)}
                            style={{
                                flex: '1',
                                maxWidth: '170px',
                                padding: '16px 10px',
                                cursor: 'pointer'
                            }}
                        >
                            <div style={{
                                fontSize: '2.2rem',
                                marginBottom: '8px',
                                transition: 'transform 0.3s var(--ease-bounce)',
                                transform: hovered === layout.count ? 'scale(1.2) rotate(-5deg)' : 'scale(1)'
                            }}>
                                {layout.icon}
                            </div>
                            <div
                                className="layout-preview"
                                style={{
                                    gridTemplateColumns: layout.grid.columns,
                                    gridTemplateRows: `repeat(${layout.grid.rows}, 1fr)`,
                                    maxHeight: '80px',
                                    marginBottom: '8px'
                                }}
                            >
                                {Array.from({ length: layout.count }).map((_, i) => (
                                    <div key={i} className="cell" />
                                ))}
                            </div>
                            <h3 style={{ fontSize: 'clamp(1rem, 3vw, 1.3rem)', marginBottom: '2px' }}>{layout.label}</h3>
                            <p style={{ fontSize: '0.72rem' }}>{layout.desc}</p>
                        </div>
                    ))}
                </div>

                {/* Feature highlights */}
                <div style={{
                    display: 'flex',
                    gap: '8px',
                    justifyContent: 'center',
                    marginBottom: '20px',
                    flexWrap: 'wrap',
                    padding: '0 16px'
                }}>
                    {['🎞️ Film Camera', '✨ Beauty Filter', '🎨 Color Filter', '🎀 Stickers'].map((feature) => (
                        <span key={feature} style={{
                            padding: '4px 12px',
                            background: 'rgba(255, 255, 255, 0.6)',
                            borderRadius: '20px',
                            fontSize: '0.72rem',
                            fontWeight: 600,
                            color: 'var(--pink-dark)',
                            backdropFilter: 'blur(8px)',
                            border: '1px solid rgba(255, 133, 179, 0.15)'
                        }}>
                            {feature}
                        </span>
                    ))}
                </div>

                {/* Confirm button */}
                <div style={{ textAlign: 'center', paddingBottom: '24px' }}>
                    <button
                        className="btn btn-primary btn-lg"
                        onClick={() => onStart(selected)}
                        style={{
                            width: '100%',
                            maxWidth: '340px',
                            fontSize: 'clamp(1rem, 3vw, 1.15rem)',
                            padding: '18px 36px',
                            boxShadow: '0 6px 30px rgba(255, 133, 179, 0.4)'
                        }}
                    >
                        📷 เริ่มถ่ายรูปเลย!
                    </button>
                    <p style={{
                        marginTop: '10px',
                        fontSize: '0.75rem',
                        color: 'var(--gray)',
                        fontWeight: 500
                    }}>
                        Pare Pare Booth • Free Photo Booth ✨
                    </p>
                </div>
            </div>
        </div>
    )
}
