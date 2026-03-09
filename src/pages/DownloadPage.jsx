import { useState, useEffect } from 'react'

// Confetti colors
const CONFETTI_COLORS = ['#FF85B3', '#C89DFF', '#8DB8FF', '#FFD88D', '#FF9B9B', '#B8F0D8', '#FFDEE9']

function Confetti() {
    const [pieces] = useState(() =>
        Array.from({ length: 40 }, (_, i) => ({
            id: i,
            left: `${Math.random() * 100}%`,
            color: CONFETTI_COLORS[Math.floor(Math.random() * CONFETTI_COLORS.length)],
            delay: `${Math.random() * 2}s`,
            size: 6 + Math.random() * 8,
            duration: `${2 + Math.random() * 2}s`,
        }))
    )

    return (
        <div className="celebration-confetti">
            {pieces.map(p => (
                <div
                    key={p.id}
                    className="confetti-piece"
                    style={{
                        left: p.left,
                        width: p.size,
                        height: p.size,
                        background: p.color,
                        animationDelay: p.delay,
                        animationDuration: p.duration,
                    }}
                />
            ))}
        </div>
    )
}

export default function DownloadPage({ finalImage, onRetake, onHome }) {
    const [saving, setSaving] = useState(false)
    const [saved, setSaved] = useState(false)
    const [showConfetti, setShowConfetti] = useState(true)

    useEffect(() => {
        const timer = setTimeout(() => setShowConfetti(false), 4000)
        return () => clearTimeout(timer)
    }, [])

    const dataURLtoBlob = (dataURL) => {
        const parts = dataURL.split(',')
        const mime = parts[0].match(/:(.*?);/)[1]
        const bstr = atob(parts[1])
        const n = bstr.length
        const u8arr = new Uint8Array(n)
        for (let i = 0; i < n; i++) u8arr[i] = bstr.charCodeAt(i)
        return new Blob([u8arr], { type: mime })
    }

    const handleDownload = async () => {
        if (!finalImage) return
        setSaving(true)

        try {
            const blob = dataURLtoBlob(finalImage)
            const blobUrl = URL.createObjectURL(blob)
            const filename = `pare-pare-booth-${Date.now()}.png`

            const link = document.createElement('a')
            link.download = filename
            link.href = blobUrl
            link.style.display = 'none'
            document.body.appendChild(link)
            link.click()

            setTimeout(() => {
                document.body.removeChild(link)
                URL.revokeObjectURL(blobUrl)
            }, 1000)

            setSaved(true)
            setTimeout(() => setSaved(false), 3000)
        } catch (err) {
            console.error('Download error:', err)
            try {
                const w = window.open()
                if (w) {
                    w.document.write(`
                        <html><head><title>Pare Pare Booth</title></head>
                        <body style="margin:0;display:flex;justify-content:center;align-items:center;min-height:100vh;background:#FFF0F5;">
                            <div style="text-align:center;padding:20px;">
                                <p style="font-family:sans-serif;color:#E7549A;margin-bottom:16px;font-size:1.1rem;">
                                    📱 กดค้างที่รูปแล้วเลือก "บันทึกรูปภาพ"
                                </p>
                                <img src="${finalImage}" style="max-width:90vw;max-height:80vh;border-radius:8px;box-shadow:0 4px 20px rgba(0,0,0,0.15);" />
                            </div>
                        </body></html>
                    `)
                }
            } catch {
                alert('ไม่สามารถบันทึกได้ ลองกดค้างที่รูปแล้วเลือก "บันทึกรูปภาพ"')
            }
        } finally {
            setSaving(false)
        }
    }

    const handleShare = async () => {
        if (!finalImage) return
        try {
            const blob = dataURLtoBlob(finalImage)
            const file = new File([blob], 'pare-pare-booth-photo.png', { type: 'image/png' })

            if (navigator.canShare && navigator.canShare({ files: [file] })) {
                await navigator.share({
                    files: [file],
                    title: 'Pare Pare Booth Photo',
                    text: 'ดูรูปถ่ายน่ารักๆ จาก Pare Pare Booth! ✨'
                })
            } else if (navigator.share) {
                await navigator.share({
                    title: 'Pare Pare Booth Photo',
                    text: 'ดูรูปถ่ายน่ารักๆ จาก Pare Pare Booth! ✨'
                })
            }
        } catch (err) {
            if (err.name !== 'AbortError') {
                console.log('Share error:', err)
            }
        }
    }

    const canShareFiles = (() => {
        try {
            if (!navigator.canShare) return false
            const testFile = new File([''], 'test.png', { type: 'image/png' })
            return navigator.canShare({ files: [testFile] })
        } catch {
            return false
        }
    })()

    const [viewOnly, setViewOnly] = useState(false)

    if (viewOnly) {
        return (
            <div style={{
                position: 'fixed', inset: 0, background: '#000', zIndex: 9999,
                display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center'
            }}>
                <div style={{ position: 'absolute', top: 20, left: 0, right: 0, textAlign: 'center', zIndex: 10 }}>
                    <p style={{ color: 'white', background: 'rgba(0,0,0,0.5)', display: 'inline-block', padding: '4px 12px', borderRadius: '20px', fontSize: '0.9rem' }}>
                        📱 กดค้างที่รูปเพื่อบันทึก
                    </p>
                </div>
                <button
                    onClick={() => setViewOnly(false)}
                    style={{
                        position: 'absolute', top: 20, right: 20,
                        background: 'rgba(255,255,255,0.2)', border: 'none', color: 'white',
                        width: '40px', height: '40px', borderRadius: '50%', fontSize: '1.5rem',
                        display: 'flex', alignItems: 'center', justifyContent: 'center', cursor: 'pointer', zIndex: 20
                    }}
                >
                    ✕
                </button>
                <img
                    src={finalImage}
                    alt="Pare Pare Booth Photo"
                    style={{ maxWidth: '100%', maxHeight: '85vh', objectFit: 'contain' }}
                />
            </div>
        )
    }

    return (
        <div className="download-container page-enter">
            {showConfetti && <Confetti />}

            <div style={{ textAlign: 'center', marginBottom: '16px' }}>
                <h2 style={{
                    fontFamily: "'Fredoka One', cursive",
                    fontSize: '2rem',
                    background: 'linear-gradient(135deg, #FF85B3, #FF5694, #C89DFF)',
                    WebkitBackgroundClip: 'text',
                    WebkitTextFillColor: 'transparent',
                    marginBottom: '8px'
                }}>
                    🎉 สวยมาก! 🎉
                </h2>
                <p style={{ color: 'var(--gray)', fontWeight: 500 }}>
                    Photo Strip ของคุณพร้อมแล้ว! ดาวน์โหลดหรือแชร์ได้เลย ✨
                </p>
            </div>

            {finalImage && (
                <div className="final-strip">
                    <img src={finalImage} alt="Pare Pare Booth Photo Strip" />
                </div>
            )}

            <div className="download-actions" style={{ flexDirection: 'column', gap: '12px' }}>
                <button
                    className="btn btn-primary btn-lg"
                    onClick={() => setViewOnly(true)}
                    style={{ width: '100%', maxWidth: '300px' }}
                >
                    📱 บันทึกรูป (สำหรับมือถือ)
                </button>

                <div style={{ display: 'flex', gap: '12px', width: '100%', maxWidth: '300px' }}>
                    <button
                        className="btn btn-outline"
                        onClick={handleDownload}
                        disabled={saving}
                        style={{ flex: 1 }}
                    >
                        {saving ? '⏳...' : saved ? '✅ สำเร็จ!' : '📥 โหลดลงเครื่อง'}
                    </button>
                    {canShareFiles && (
                        <button className="btn btn-secondary" onClick={handleShare} style={{ flex: 1 }}>
                            📤 แชร์
                        </button>
                    )}
                </div>
            </div>

            <div className="download-actions" style={{ marginTop: '24px' }}>
                <button className="btn btn-outline" onClick={onRetake}>
                    📷 ถ่ายใหม่
                </button>
                <button className="btn btn-outline" onClick={onHome}>
                    🏠 หน้าหลัก
                </button>
            </div>

            <p style={{
                marginTop: '16px',
                fontSize: '0.72rem',
                color: 'var(--gray)',
                fontWeight: 500,
                opacity: 0.6
            }}>
                Made with ❤️ by Pare Pare Booth
            </p>
        </div>
    )
}
