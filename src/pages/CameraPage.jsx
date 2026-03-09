import { useState, useRef, useEffect, useCallback } from 'react'

// ============ CAMERA FILTERS (Color Grading) ============
const CAMERA_FILTERS = [
    { id: 'none', label: 'Original', icon: '✨', css: 'none' },
    { id: 'bw', label: 'B&W', icon: '🎬', css: 'grayscale(1)' },
    { id: 'sepia', label: 'Sepia', icon: '🎞️', css: 'sepia(0.85)' },
    { id: 'warm', label: 'Warm', icon: '☀️', css: 'sepia(0.3) saturate(1.4) brightness(1.05)' },
    { id: 'cool', label: 'Cool', icon: '❄️', css: 'saturate(0.8) brightness(1.05) hue-rotate(20deg)' },
    { id: 'vivid', label: 'Vivid', icon: '🌈', css: 'saturate(1.8) contrast(1.1)' },
    { id: 'dreamy', label: 'Dreamy', icon: '☁️', css: 'brightness(1.15) contrast(0.85) saturate(1.2)' },
    { id: 'pink', label: 'Pink', icon: '🎀', css: 'saturate(1.3) hue-rotate(-10deg) brightness(1.08)' },
    { id: 'vintage', label: 'Vintage', icon: '📼', css: 'sepia(0.4) contrast(1.15) brightness(0.9)' },
    { id: 'dramatic', label: 'Dramatic', icon: '🎭', css: 'brightness(0.85) contrast(1.3) saturate(1.1)' },
    { id: 'soft', label: 'Soft', icon: '🌸', css: 'brightness(1.1) contrast(0.9) saturate(0.85)' },
    { id: 'pop', label: 'Pop', icon: '🍭', css: 'saturate(2) contrast(1.2) brightness(1.05)' },
    { id: 'golden', label: 'Golden', icon: '🏆', css: 'sepia(0.35) saturate(1.5) brightness(1.05)' },
    { id: 'emerald', label: 'Emerald', icon: '🌿', css: 'saturate(1.2) hue-rotate(40deg) brightness(0.95)' },
    { id: 'noir', label: 'Noir', icon: '🖤', css: 'grayscale(1) contrast(1.3) brightness(0.85)' },
    { id: 'sunset', label: 'Sunset', icon: '🌅', css: 'sepia(0.3) hue-rotate(-20deg) saturate(1.6) brightness(1.05)' },
    { id: 'frost', label: 'Frost', icon: '🧊', css: 'saturate(0.5) brightness(1.15) hue-rotate(15deg)' },
    { id: 'lomo', label: 'Lomo', icon: '📷', css: 'contrast(1.4) saturate(1.6) brightness(0.95)' },
    { id: 'cyberpunk', label: 'Cyber', icon: '👾', css: 'saturate(1.5) hue-rotate(280deg) contrast(1.2) brightness(0.95)' },
    { id: 'pastel', label: 'Pastel', icon: '🧁', css: 'brightness(1.15) saturate(0.7) contrast(0.85)' },
]

// ============ BEAUTY FILTERS (Face Enhancement) ============
const BEAUTY_PRESETS = [
    { id: 'off', label: 'ปิด', icon: '🚫', smooth: 0, bright: 0, glow: 0 },
    { id: 'natural', label: 'Natural', icon: '🌿', smooth: 2, bright: 0.03, glow: 0.15 },
    { id: 'soft-skin', label: 'Soft Skin', icon: '✨', smooth: 4, bright: 0.05, glow: 0.2 },
    { id: 'glow', label: 'Glow', icon: '💫', smooth: 3, bright: 0.08, glow: 0.35 },
    { id: 'porcelain', label: 'Porcelain', icon: '🤍', smooth: 6, bright: 0.06, glow: 0.25 },
    { id: 'studio', label: 'Studio', icon: '📸', smooth: 4, bright: 0.04, glow: 0.18 },
    { id: 'glamour', label: 'Glamour', icon: '👑', smooth: 5, bright: 0.07, glow: 0.3 },
    { id: 'selfie', label: 'Selfie Pro', icon: '🤳', smooth: 5, bright: 0.06, glow: 0.28 },
    { id: 'clear', label: 'Clear Skin', icon: '💎', smooth: 7, bright: 0.04, glow: 0.15 },
    { id: 'dreamy-b', label: 'Dreamy', icon: '☁️', smooth: 6, bright: 0.1, glow: 0.4 },
    { id: 'warm-glow', label: 'Warm Glow', icon: '🔆', smooth: 3, bright: 0.06, glow: 0.22 },
    { id: 'cool-tone', label: 'Cool Tone', icon: '🧊', smooth: 3, bright: 0.04, glow: 0.18 },
]

// ============ FILM CAMERA SIMULATIONS ============
const FILM_CAMERAS = [
    { id: 'none', label: 'ไม่ใช้ฟิล์ม', brand: '', icon: '📷', css: 'none', grain: 0, vignette: 0 },
    { id: 'portra400', label: 'Portra 400', brand: 'Kodak', icon: '🟡', css: 'sepia(0.15) saturate(1.2) brightness(1.05) contrast(0.95)', grain: 0.12, vignette: 0.25, desc: 'Warm skin tones, soft pastels' },
    { id: 'gold200', label: 'Gold 200', brand: 'Kodak', icon: '🌟', css: 'sepia(0.25) saturate(1.4) brightness(1.08) contrast(1.05)', grain: 0.18, vignette: 0.3, desc: 'Classic warm golden look' },
    { id: 'ektar100', label: 'Ektar 100', brand: 'Kodak', icon: '🔴', css: 'saturate(1.7) contrast(1.15) brightness(1.02)', grain: 0.08, vignette: 0.2, desc: 'Ultra vivid, fine grain' },
    { id: 'superia400', label: 'Superia 400', brand: 'Fujifilm', icon: '🟢', css: 'saturate(1.15) hue-rotate(8deg) contrast(0.95) brightness(1.05)', grain: 0.15, vignette: 0.25, desc: 'Cool greens, natural tones' },
    { id: 'pro400h', label: 'Pro 400H', brand: 'Fujifilm', icon: '💠', css: 'saturate(0.85) brightness(1.1) contrast(0.9) hue-rotate(5deg)', grain: 0.1, vignette: 0.2, desc: 'Soft pastel, dreamy' },
    { id: 'velvia50', label: 'Velvia 50', brand: 'Fujifilm', icon: '🟣', css: 'saturate(2.0) contrast(1.25) brightness(0.95)', grain: 0.06, vignette: 0.3, desc: 'Ultra vivid, deep colors' },
    { id: 'hp5', label: 'HP5 Plus', brand: 'Ilford', icon: '⬛', css: 'grayscale(1) contrast(1.15) brightness(1.05)', grain: 0.22, vignette: 0.35, desc: 'Classic B&W, dramatic' },
    { id: 'polaroid600', label: '600 Film', brand: 'Polaroid', icon: '🤍', css: 'sepia(0.2) brightness(1.1) contrast(0.85) saturate(0.9)', grain: 0.14, vignette: 0.2, desc: 'Faded, warm, nostalgic' },
    { id: 'lomo800', label: '800', brand: 'Lomography', icon: '🌈', css: 'saturate(1.8) hue-rotate(-15deg) contrast(1.3) brightness(0.95)', grain: 0.2, vignette: 0.4, desc: 'Cross-processed, wild colors' },
    { id: 'cinestill800t', label: '800T', brand: 'CineStill', icon: '🎬', css: 'hue-rotate(10deg) saturate(1.3) contrast(1.1) brightness(0.98)', grain: 0.16, vignette: 0.3, desc: 'Cinematic tungsten halation' },
]

export default function CameraPage({ photoCount, onComplete, onBack }) {
    const videoRef = useRef(null)
    const canvasRef = useRef(null)
    const beautyCanvasRef = useRef(null)
    const streamRef = useRef(null)
    const animFrameRef = useRef(null)
    const [photos, setPhotos] = useState([])
    const [countdown, setCountdown] = useState(null)
    const [isCapturing, setIsCapturing] = useState(false)
    const [showFlash, setShowFlash] = useState(false)
    const [cameraReady, setCameraReady] = useState(false)
    const [error, setError] = useState(null)
    const [waitingForUser, setWaitingForUser] = useState(true)
    const [facingMode, setFacingMode] = useState('user')
    const [hasMultipleCameras, setHasMultipleCameras] = useState(false)
    const [cameraLoading, setCameraLoading] = useState(false)
    const [activeFilter, setActiveFilter] = useState('none')
    const [activeBeauty, setActiveBeauty] = useState('off')
    const [activeFilm, setActiveFilm] = useState('none')
    const [filterTab, setFilterTab] = useState('beauty') // 'beauty' | 'color' | 'film'

    const checkCameras = useCallback(async () => {
        try {
            const devices = await navigator.mediaDevices.enumerateDevices()
            const videoDevices = devices.filter(d => d.kind === 'videoinput')
            setHasMultipleCameras(videoDevices.length > 1)
            return videoDevices.length > 0
        } catch {
            return true
        }
    }, [])

    const requestCamera = useCallback(async (facing) => {
        setWaitingForUser(false)
        setError(null)
        setCameraReady(false)
        setCameraLoading(true)

        if (!navigator.mediaDevices || !navigator.mediaDevices.getUserMedia) {
            setError('not_supported')
            setCameraLoading(false)
            return
        }

        if (streamRef.current) {
            streamRef.current.getTracks().forEach(t => t.stop())
            streamRef.current = null
        }

        const mode = facing || facingMode
        const strategies = [
            { video: { facingMode: { ideal: mode }, width: { ideal: 1280 }, height: { ideal: 960 } } },
            { video: { facingMode: { exact: mode } } },
            { video: { facingMode: mode } },
            { video: true }
        ]

        for (const constraints of strategies) {
            try {
                const stream = await navigator.mediaDevices.getUserMedia(constraints)
                streamRef.current = stream
                if (videoRef.current) {
                    videoRef.current.srcObject = stream
                    await new Promise((resolve, reject) => {
                        videoRef.current.onloadedmetadata = () => {
                            videoRef.current.play().then(resolve).catch(resolve)
                        }
                        videoRef.current.onerror = reject
                        setTimeout(resolve, 5000)
                    })
                    setCameraReady(true)
                    setCameraLoading(false)
                    checkCameras()
                    return
                }
            } catch (err) {
                console.warn(`Camera strategy failed:`, constraints, err.name)
            }
        }

        setCameraLoading(false)
        const hasCam = await checkCameras()
        if (!hasCam) setError('not_found')
        else setError('denied')
    }, [facingMode, checkCameras])

    const switchCamera = useCallback(async () => {
        const newMode = facingMode === 'user' ? 'environment' : 'user'
        setFacingMode(newMode)
        await requestCamera(newMode)
    }, [facingMode, requestCamera])

    useEffect(() => {
        return () => {
            if (streamRef.current) {
                streamRef.current.getTracks().forEach(t => t.stop())
            }
            if (animFrameRef.current) {
                cancelAnimationFrame(animFrameRef.current)
            }
        }
    }, [])

    // ============ BEAUTY MODE PROCESSING ============
    const currentBeauty = BEAUTY_PRESETS.find(p => p.id === activeBeauty) || BEAUTY_PRESETS[0]
    const isBeautyActive = activeBeauty !== 'off'

    // Real-time beauty processing loop
    useEffect(() => {
        if (!cameraReady || !isBeautyActive) {
            if (animFrameRef.current) {
                cancelAnimationFrame(animFrameRef.current)
                animFrameRef.current = null
            }
            return
        }

        const video = videoRef.current
        const beautyCanvas = beautyCanvasRef.current
        if (!video || !beautyCanvas) return

        const ctx = beautyCanvas.getContext('2d', { willReadFrequently: true })
        let running = true

        const processFrame = () => {
            if (!running || !video.videoWidth) {
                animFrameRef.current = requestAnimationFrame(processFrame)
                return
            }

            // Match canvas to video dimensions (scaled down for performance)
            const scale = Math.min(1, 480 / video.videoWidth)
            const w = Math.floor(video.videoWidth * scale)
            const h = Math.floor(video.videoHeight * scale)

            if (beautyCanvas.width !== w || beautyCanvas.height !== h) {
                beautyCanvas.width = w
                beautyCanvas.height = h
            }

            // Draw video frame
            ctx.save()
            if (facingMode === 'user') {
                ctx.translate(w, 0)
                ctx.scale(-1, 1)
            }
            ctx.drawImage(video, 0, 0, w, h)
            ctx.restore()

            // Apply beauty effects
            const beauty = currentBeauty

            // 1. Skin Smoothing via iterative box blur
            if (beauty.smooth > 0) {
                // Use StackBlur-like approach with CSS filter on temp canvas
                const tempCanvas = document.createElement('canvas')
                tempCanvas.width = w
                tempCanvas.height = h
                const tempCtx = tempCanvas.getContext('2d')

                // Draw blurred version
                tempCtx.filter = `blur(${beauty.smooth}px)`
                tempCtx.drawImage(beautyCanvas, 0, 0, w, h)

                // Blend: mix original and blurred (skin smoothing effect)
                ctx.globalAlpha = 0.55 // blend ratio
                ctx.drawImage(tempCanvas, 0, 0, w, h)
                ctx.globalAlpha = 1.0
            }

            // 2. Brightness boost
            if (beauty.bright > 0) {
                ctx.fillStyle = `rgba(255, 255, 255, ${beauty.bright})`
                ctx.fillRect(0, 0, w, h)
            }

            // 3. Glow effect (soft light overlay)
            if (beauty.glow > 0) {
                const glowCanvas = document.createElement('canvas')
                glowCanvas.width = w
                glowCanvas.height = h
                const glowCtx = glowCanvas.getContext('2d')
                glowCtx.filter = `blur(${12}px) brightness(1.3)`
                glowCtx.drawImage(beautyCanvas, 0, 0, w, h)

                ctx.globalCompositeOperation = 'screen'
                ctx.globalAlpha = beauty.glow
                ctx.drawImage(glowCanvas, 0, 0, w, h)
                ctx.globalCompositeOperation = 'source-over'
                ctx.globalAlpha = 1.0
            }

            animFrameRef.current = requestAnimationFrame(processFrame)
        }

        processFrame()

        return () => {
            running = false
            if (animFrameRef.current) {
                cancelAnimationFrame(animFrameRef.current)
            }
        }
    }, [cameraReady, isBeautyActive, activeBeauty, currentBeauty, facingMode])

    // Get current filter CSS (combine color filter + film camera)
    const currentFilmCamera = FILM_CAMERAS.find(f => f.id === activeFilm) || FILM_CAMERAS[0]
    const isFilmActive = activeFilm !== 'none'
    const combinedFilterCSS = (() => {
        const colorCSS = CAMERA_FILTERS.find(f => f.id === activeFilter)?.css || 'none'
        const filmCSS = currentFilmCamera.css || 'none'
        if (colorCSS === 'none' && filmCSS === 'none') return 'none'
        if (colorCSS === 'none') return filmCSS
        if (filmCSS === 'none') return colorCSS
        return `${colorCSS} ${filmCSS}`
    })()
    const currentFilterCSS = combinedFilterCSS

    // Capture photo with beauty + color filter applied
    const capturePhoto = useCallback(() => {
        const video = videoRef.current
        const canvas = canvasRef.current
        if (!video || !canvas) return null

        // Use full resolution for capture
        canvas.width = video.videoWidth
        canvas.height = video.videoHeight
        const ctx = canvas.getContext('2d')

        // Apply color filter + film camera filter
        const colorCSS = CAMERA_FILTERS.find(f => f.id === activeFilter)?.css || 'none'
        const filmCam = FILM_CAMERAS.find(f => f.id === activeFilm) || FILM_CAMERAS[0]
        const filmCSS = filmCam.css || 'none'
        let combinedFilter = 'none'
        if (colorCSS !== 'none' && filmCSS !== 'none') combinedFilter = `${colorCSS} ${filmCSS}`
        else if (colorCSS !== 'none') combinedFilter = colorCSS
        else if (filmCSS !== 'none') combinedFilter = filmCSS
        ctx.filter = combinedFilter

        if (facingMode === 'user') {
            ctx.translate(canvas.width, 0)
            ctx.scale(-1, 1)
        }
        ctx.drawImage(video, 0, 0)
        ctx.setTransform(1, 0, 0, 1, 0, 0)
        ctx.filter = 'none'

        // Apply beauty effects to the captured image
        const beauty = BEAUTY_PRESETS.find(p => p.id === activeBeauty) || BEAUTY_PRESETS[0]
        if (beauty.smooth > 0 || beauty.bright > 0 || beauty.glow > 0) {
            const w = canvas.width
            const h = canvas.height

            // Skin smoothing
            if (beauty.smooth > 0) {
                const tempCanvas = document.createElement('canvas')
                tempCanvas.width = w
                tempCanvas.height = h
                const tempCtx = tempCanvas.getContext('2d')
                // Scale up blur for full resolution
                const blurAmount = beauty.smooth * (w / 480)
                tempCtx.filter = `blur(${blurAmount}px)`
                tempCtx.drawImage(canvas, 0, 0, w, h)
                ctx.globalAlpha = 0.55
                ctx.drawImage(tempCanvas, 0, 0, w, h)
                ctx.globalAlpha = 1.0
            }

            // Brightness
            if (beauty.bright > 0) {
                ctx.fillStyle = `rgba(255, 255, 255, ${beauty.bright})`
                ctx.fillRect(0, 0, w, h)
            }

            // Glow
            if (beauty.glow > 0) {
                const glowCanvas = document.createElement('canvas')
                glowCanvas.width = w
                glowCanvas.height = h
                const glowCtx = glowCanvas.getContext('2d')
                const glowBlur = 12 * (w / 480)
                glowCtx.filter = `blur(${glowBlur}px) brightness(1.3)`
                glowCtx.drawImage(canvas, 0, 0, w, h)
                ctx.globalCompositeOperation = 'screen'
                ctx.globalAlpha = beauty.glow
                ctx.drawImage(glowCanvas, 0, 0, w, h)
                ctx.globalCompositeOperation = 'source-over'
                ctx.globalAlpha = 1.0
            }
        }

        // Apply film grain + vignette to captured image
        if (filmCam.grain > 0 || filmCam.vignette > 0) {
            const w = canvas.width
            const h = canvas.height

            // Grain effect
            if (filmCam.grain > 0) {
                const grainData = ctx.getImageData(0, 0, w, h)
                const pixels = grainData.data
                const intensity = filmCam.grain * 60
                for (let i = 0; i < pixels.length; i += 4) {
                    const noise = (Math.random() - 0.5) * intensity
                    pixels[i] += noise
                    pixels[i + 1] += noise
                    pixels[i + 2] += noise
                }
                ctx.putImageData(grainData, 0, 0)
            }

            // Vignette effect
            if (filmCam.vignette > 0) {
                const gradient = ctx.createRadialGradient(w / 2, h / 2, w * 0.3, w / 2, h / 2, w * 0.85)
                gradient.addColorStop(0, 'rgba(0,0,0,0)')
                gradient.addColorStop(1, `rgba(0,0,0,${filmCam.vignette})`)
                ctx.fillStyle = gradient
                ctx.fillRect(0, 0, w, h)
            }
        }

        return canvas.toDataURL('image/png')
    }, [facingMode, activeFilter, activeBeauty, activeFilm])

    const startCountdown = useCallback(() => {
        if (isCapturing || photos.length >= photoCount) return
        setIsCapturing(true)
        let count = 3
        setCountdown(count)

        const timer = setInterval(() => {
            count--
            if (count > 0) {
                setCountdown(count)
            } else {
                clearInterval(timer)
                setCountdown(null)
                setShowFlash(true)
                setTimeout(() => setShowFlash(false), 300)

                const photoData = capturePhoto()
                if (photoData) {
                    setPhotos(prev => {
                        const newPhotos = [...prev, photoData]
                        if (newPhotos.length >= photoCount) {
                            setTimeout(() => {
                                if (streamRef.current) {
                                    streamRef.current.getTracks().forEach(t => t.stop())
                                }
                                onComplete(newPhotos)
                            }, 500)
                        }
                        return newPhotos
                    })
                }
                setIsCapturing(false)
            }
        }, 1000)
    }, [isCapturing, photos.length, photoCount, capturePhoto, onComplete])

    useEffect(() => {
        if (photos.length > 0 && photos.length < photoCount && !isCapturing) {
            const autoTimer = setTimeout(() => startCountdown(), 1500)
            return () => clearTimeout(autoTimer)
        }
    }, [photos.length, photoCount, isCapturing, startCountdown])

    // ============ WAITING FOR USER ============
    if (waitingForUser) {
        return (
            <div className="home-page">
                <button className="btn btn-outline btn-sm back-btn" onClick={onBack}>← กลับ</button>
                <div className="glass-card" style={{ padding: '48px 40px', textAlign: 'center', maxWidth: '460px' }}>
                    <div style={{ fontSize: '5rem', marginBottom: '20px', lineHeight: 1 }}>📸</div>
                    <h2 style={{ fontFamily: "'Fredoka One', cursive", color: 'var(--purple-dark)', marginBottom: '12px', fontSize: '1.8rem' }}>
                        พร้อมถ่ายรูปมั้ย?
                    </h2>
                    <p style={{ color: 'var(--gray)', marginBottom: '8px', fontWeight: 500, lineHeight: 1.6 }}>
                        กดปุ่มด้านล่างเพื่อเปิดกล้อง<br />
                        Browser จะถามขออนุญาตใช้กล้อง<br />
                        <strong>กรุณากด "อนุญาต" (Allow) ✅</strong>
                    </p>
                    <p style={{ color: 'var(--pink-dark)', fontSize: '0.85rem', marginBottom: '24px', fontWeight: 600 }}>
                        📷 จะถ่ายทั้งหมด {photoCount} รูป
                    </p>
                    <div style={{ display: 'flex', gap: '12px', justifyContent: 'center', flexWrap: 'wrap' }}>
                        <button className="btn btn-primary btn-lg" onClick={() => requestCamera('user')} style={{ fontSize: '1.1rem' }}>
                            🤳 กล้องหน้า
                        </button>
                        <button className="btn btn-secondary btn-lg" onClick={() => { setFacingMode('environment'); requestCamera('environment'); }} style={{ fontSize: '1.1rem' }}>
                            📷 กล้องหลัง
                        </button>
                    </div>
                </div>
            </div>
        )
    }

    // ============ ERROR SCREEN ============
    if (error) {
        const errorMessages = {
            denied: { icon: '🔒', title: 'กล้องถูกบล็อก!', desc: 'กรุณาทำตามนี้:', steps: ['🔒 คลิกไอคอนรูปกุญแจที่ Address Bar', '📷 หา "Camera" แล้วเปลี่ยนเป็น "Allow"', '🔄 กด Refresh หน้าเว็บ แล้วลองใหม่', '📱 บนมือถือ: Settings > Chrome > Camera > Allow'] },
            not_found: { icon: '📷', title: 'ไม่พบกล้อง!', desc: 'ไม่พบกล้องบนอุปกรณ์:', steps: ['🔌 ตรวจสอบว่ามีกล้อง/Webcam', '📱 ลองกดปุ่ม "กล้องหลัง" แทน', '🔄 ลอง Refresh แล้วกดอนุญาตใหม่'] },
            in_use: { icon: '⚠️', title: 'กล้องถูกใช้งานอยู่!', desc: 'ปิดแอพอื่นแล้วลองใหม่', steps: ['❌ ปิด Zoom, Teams หรือแอพกล้องอื่น', '🔄 กดลองใหม่'] },
            not_supported: { icon: '🚫', title: 'Browser ไม่รองรับ!', desc: 'ลองใช้ Chrome หรือ Safari:', steps: ['🌐 ใช้ Chrome, Safari หรือ Edge เวอร์ชันล่าสุด', '🔒 เข้าเว็บผ่าน HTTPS เท่านั้น'] },
            unknown: { icon: '😢', title: 'เปิดกล้องไม่ได้!', desc: 'ลองวิธีนี้:', steps: ['🔒 กดไอคอนกุญแจที่ Address Bar > Allow Camera', '🔄 Refresh แล้วลองใหม่', '🌐 ลองเปิดในแอพ Chrome แทน'] }
        }
        const errInfo = errorMessages[error] || errorMessages.unknown
        return (
            <div className="home-page">
                <div className="glass-card" style={{ padding: '36px', textAlign: 'center', maxWidth: '500px' }}>
                    <div style={{ fontSize: '3.5rem', marginBottom: '12px' }}>{errInfo.icon}</div>
                    <h2 style={{ color: 'var(--pink-dark)', marginBottom: '8px', fontFamily: "'Fredoka One', cursive", fontSize: '1.5rem' }}>{errInfo.title}</h2>
                    <p style={{ color: 'var(--gray)', marginBottom: '16px', fontSize: '0.9rem' }}>{errInfo.desc}</p>
                    <div style={{ textAlign: 'left', background: 'var(--purple-light)', padding: '14px 18px', borderRadius: 'var(--radius-md)', marginBottom: '20px' }}>
                        {errInfo.steps.map((step, i) => (<p key={i} style={{ margin: '6px 0', fontSize: '0.85rem', color: 'var(--dark)', fontWeight: 500 }}>{step}</p>))}
                    </div>
                    <div style={{ display: 'flex', gap: '10px', justifyContent: 'center', flexWrap: 'wrap' }}>
                        <button className="btn btn-primary" onClick={() => { setWaitingForUser(true); setError(null); }}>🔄 ลองใหม่</button>
                        <button className="btn btn-outline" onClick={onBack}>← กลับ</button>
                    </div>
                </div>
            </div>
        )
    }

    // ============ CAMERA VIEW ============
    return (
        <div className="home-page" style={{ justifyContent: 'flex-start', paddingTop: '10px', gap: '0' }}>
            <button className="btn btn-outline btn-sm back-btn" onClick={onBack}>← กลับ</button>

            <div style={{ position: 'relative', width: '100%', maxWidth: '640px' }}>
                {/* Camera Container */}
                <div className={`camera-container ${showFlash ? 'camera-shake' : ''}`} style={{ aspectRatio: '3/4' }}>
                    {/* Raw video (hidden when beauty mode is on) */}
                    <video
                        ref={videoRef}
                        autoPlay
                        playsInline
                        muted
                        style={{
                            opacity: cameraReady ? (isBeautyActive ? 0 : 1) : 0,
                            transform: facingMode === 'user' ? 'scaleX(-1)' : 'none',
                            filter: currentFilterCSS,
                            position: 'absolute',
                            width: '100%',
                            height: '100%',
                            objectFit: 'cover'
                        }}
                    />

                    {/* Beauty-processed canvas (shown when beauty mode is on) */}
                    <canvas
                        ref={beautyCanvasRef}
                        style={{
                            display: isBeautyActive && cameraReady ? 'block' : 'none',
                            width: '100%',
                            height: '100%',
                            objectFit: 'cover',
                            filter: currentFilterCSS
                        }}
                    />

                    {/* Hidden capture canvas */}
                    <canvas ref={canvasRef} style={{ display: 'none' }} />

                    {(!cameraReady || cameraLoading) && (
                        <div style={{
                            display: 'flex', alignItems: 'center', justifyContent: 'center',
                            position: 'absolute', inset: 0, color: 'white', flexDirection: 'column', gap: '12px'
                        }}>
                            <div className="spinner" />
                            <span>กำลังเปิดกล้อง...</span>
                            <span style={{ fontSize: '0.8rem', opacity: 0.7 }}>กดอนุญาต (Allow) ถ้า Browser ถาม</span>
                        </div>
                    )}

                    <div className="photo-counter">📷 {photos.length} / {photoCount}</div>

                    {/* Beauty mode badge */}
                    {isBeautyActive && cameraReady && (
                        <div style={{
                            position: 'absolute', top: 16, left: 16,
                            background: 'rgba(200, 157, 255, 0.8)', backdropFilter: 'blur(10px)',
                            color: 'white', padding: '4px 12px', borderRadius: '20px',
                            fontSize: '0.75rem', fontWeight: 700, zIndex: 5,
                            display: 'flex', alignItems: 'center', gap: '4px'
                        }}>
                            ✨ Beauty: {currentBeauty.label}
                        </div>
                    )}

                    {/* Film camera badge */}
                    {isFilmActive && cameraReady && (
                        <div style={{
                            position: 'absolute', top: isBeautyActive ? 48 : 16, left: 16,
                            background: 'rgba(30, 30, 30, 0.75)', backdropFilter: 'blur(10px)',
                            color: 'white', padding: '4px 12px', borderRadius: '20px',
                            fontSize: '0.72rem', fontWeight: 700, zIndex: 5,
                            display: 'flex', alignItems: 'center', gap: '5px',
                            border: '1px solid rgba(255,255,255,0.2)'
                        }}>
                            🎞️ {currentFilmCamera.brand} {currentFilmCamera.label}
                        </div>
                    )}

                    {/* Film grain overlay */}
                    {isFilmActive && cameraReady && currentFilmCamera.grain > 0 && (
                        <div className="film-grain-overlay" style={{ opacity: currentFilmCamera.grain * 2 }} />
                    )}

                    {/* Film vignette overlay */}
                    {isFilmActive && cameraReady && currentFilmCamera.vignette > 0 && (
                        <div className="film-vignette-overlay" style={{
                            background: `radial-gradient(circle, transparent 40%, rgba(0,0,0,${currentFilmCamera.vignette}) 100%)`
                        }} />
                    )}

                    {countdown !== null && (
                        <div className="camera-overlay">
                            <div className="countdown-display" key={countdown}>{countdown}</div>
                        </div>
                    )}

                    {showFlash && <div className="capture-flash" />}
                </div>

                {/* Controls */}
                <div className="camera-controls" style={{ marginTop: '10px' }}>
                    {hasMultipleCameras && (
                        <button className="btn btn-icon btn-outline" onClick={switchCamera} title="สลับกล้อง" style={{ fontSize: '1.3rem' }}>🔄</button>
                    )}
                    <button
                        className="capture-btn"
                        onClick={startCountdown}
                        disabled={isCapturing || photos.length >= photoCount || !cameraReady}
                        title="ถ่ายรูป"
                    />
                    {hasMultipleCameras && <div style={{ width: '48px' }} />}
                </div>

                {/* Photo Thumbnails */}
                <div className="thumbnails-strip" style={{ marginTop: '8px' }}>
                    {Array.from({ length: photoCount }).map((_, i) => (
                        <div key={i} className={`thumbnail ${photos[i] ? 'captured' : 'empty'}`}>
                            {photos[i] ? <img src={photos[i]} alt={`Photo ${i + 1}`} /> : <span>{i + 1}</span>}
                        </div>
                    ))}
                </div>

                {/* ============ FILTER TABS ============ */}
                <div className="camera-filter-tabs">
                    <button
                        className={`camera-tab-btn ${filterTab === 'beauty' ? 'active' : ''}`}
                        onClick={() => setFilterTab('beauty')}
                    >
                        ✨ Beauty
                    </button>
                    <button
                        className={`camera-tab-btn ${filterTab === 'color' ? 'active' : ''}`}
                        onClick={() => setFilterTab('color')}
                    >
                        🎨 Color
                    </button>
                    <button
                        className={`camera-tab-btn ${filterTab === 'film' ? 'active' : ''}`}
                        onClick={() => setFilterTab('film')}
                    >
                        🎞️ Film Camera
                    </button>
                </div>

                {/* Beauty Filter Strip */}
                {filterTab === 'beauty' && (
                    <div className="camera-filter-strip">
                        <div className="camera-filter-scroll">
                            {BEAUTY_PRESETS.map(preset => (
                                <button
                                    key={preset.id}
                                    className={`camera-filter-item ${activeBeauty === preset.id ? 'active' : ''}`}
                                    onClick={() => setActiveBeauty(preset.id)}
                                >
                                    <div className="camera-filter-icon">{preset.icon}</div>
                                    <span className="camera-filter-label">{preset.label}</span>
                                </button>
                            ))}
                        </div>
                    </div>
                )}

                {/* Film Camera Strip */}
                {filterTab === 'film' && (
                    <div className="camera-filter-strip">
                        <div className="camera-filter-scroll">
                            {FILM_CAMERAS.map(film => (
                                <button
                                    key={film.id}
                                    className={`camera-filter-item film-item ${activeFilm === film.id ? 'active' : ''}`}
                                    onClick={() => setActiveFilm(film.id)}
                                >
                                    <div className="camera-filter-icon">{film.icon}</div>
                                    <span className="camera-filter-label">
                                        {film.brand ? <span style={{ fontSize: '0.55rem', opacity: 0.7, display: 'block', lineHeight: 1 }}>{film.brand}</span> : null}
                                        {film.label}
                                    </span>
                                </button>
                            ))}
                        </div>
                    </div>
                )}

                {/* Color Filter Strip */}
                {filterTab === 'color' && (
                    <div className="camera-filter-strip">
                        <div className="camera-filter-scroll">
                            {CAMERA_FILTERS.map(filter => (
                                <button
                                    key={filter.id}
                                    className={`camera-filter-item ${activeFilter === filter.id ? 'active' : ''}`}
                                    onClick={() => setActiveFilter(filter.id)}
                                >
                                    <div className="camera-filter-icon">{filter.icon}</div>
                                    <span className="camera-filter-label">{filter.label}</span>
                                </button>
                            ))}
                        </div>
                    </div>
                )}
            </div>
        </div>
    )
}
