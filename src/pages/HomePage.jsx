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

    return (
        <div className="home-page" style={{ justifyContent: 'flex-start', paddingTop: '24px', minHeight: 'auto', gap: '0' }}>
            {/* Compact Hero */}
            <div className="hero-section" style={{ marginBottom: '20px' }}>
                <h1 className="hero-title" style={{ fontSize: 'clamp(1.8rem, 5vw, 3rem)', marginBottom: '8px' }}>
                    📸 Photo Booth
                </h1>
                <p className="hero-subtitle" style={{ fontSize: 'clamp(0.85rem, 2.5vw, 1.1rem)', lineHeight: '1.4', margin: '0 auto' }}>
                    สร้างรูปถ่ายน่ารักๆ กับเพื่อนของคุณ! ✨
                </p>
            </div>

            {/* Layout Selection - Horizontal on mobile */}
            <div className="layouts-section" style={{ width: '100%', maxWidth: '600px' }}>
                <h2 style={{ fontSize: 'clamp(1rem, 3vw, 1.3rem)', marginBottom: '12px', textAlign: 'center', fontFamily: "'Fredoka One', cursive", color: 'var(--purple-dark)' }}>
                    เลือกจำนวนรูปถ่าย 🎀
                </h2>

                {/* Horizontal layout cards - always visible */}
                <div style={{
                    display: 'flex',
                    gap: '10px',
                    justifyContent: 'center',
                    marginBottom: '20px',
                    padding: '0 8px'
                }}>
                    {layouts.map((layout) => (
                        <div
                            key={layout.count}
                            className={`layout-card ${selected === layout.count ? 'active' : ''}`}
                            onClick={() => setSelected(layout.count)}
                            style={{
                                flex: '1',
                                maxWidth: '160px',
                                padding: '14px 8px',
                                cursor: 'pointer'
                            }}
                        >
                            <div style={{ fontSize: '2rem', marginBottom: '6px' }}>{layout.icon}</div>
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
                            <p style={{ fontSize: '0.75rem' }}>{layout.desc}</p>
                        </div>
                    ))}
                </div>

                {/* Always visible confirm button */}
                <div style={{ textAlign: 'center', paddingBottom: '24px' }}>
                    <button
                        className="btn btn-primary btn-lg"
                        onClick={() => onStart(selected)}
                        style={{
                            width: '100%',
                            maxWidth: '320px',
                            fontSize: 'clamp(1rem, 3vw, 1.15rem)',
                            padding: '16px 32px',
                            boxShadow: '0 6px 25px rgba(231, 90, 151, 0.4)'
                        }}
                    >
                        📷 เริ่มถ่ายรูปเลย!
                    </button>
                </div>
            </div>
        </div>
    )
}
