import { useState, useCallback } from 'react'

import HomePage from './pages/HomePage'
import CameraPage from './pages/CameraPage'
import DecoratePage from './pages/DecoratePage'
import DownloadPage from './pages/DownloadPage'

function App() {
    const [page, setPage] = useState('home')
    const [photoCount, setPhotoCount] = useState(4)
    const [capturedPhotos, setCapturedPhotos] = useState([])
    const [finalImage, setFinalImage] = useState(null)

    const goHome = useCallback(() => {
        setPage('home')
        setCapturedPhotos([])
        setFinalImage(null)
    }, [])

    const startCapture = useCallback((count) => {
        setPhotoCount(count)
        setCapturedPhotos([])
        setPage('camera')
    }, [])

    const onCaptureComplete = useCallback((photos) => {
        setCapturedPhotos(photos)
        setPage('decorate')
    }, [])

    const onDecorateComplete = useCallback((image) => {
        setFinalImage(image)
        setPage('download')
    }, [])

    return (
        <>
            {/* Animated Background */}
            <div className="animated-bg">
                <div className="bubble"></div>
                <div className="bubble"></div>
                <div className="bubble"></div>
                <div className="bubble"></div>
                <div className="bubble"></div>
            </div>

            {/* Header */}
            <header className="app-header">
                <div className="app-logo" onClick={goHome}>
                    ✨ Pare Pare Booth ✨
                </div>
            </header>

            {/* Pages */}
            <div className="page-enter" key={page}>
                {page === 'home' && (
                    <HomePage onStart={startCapture} />
                )}
                {page === 'camera' && (
                    <CameraPage
                        photoCount={photoCount}
                        onComplete={onCaptureComplete}
                        onBack={goHome}
                    />
                )}
                {page === 'decorate' && (
                    <DecoratePage
                        photos={capturedPhotos}
                        photoCount={photoCount}
                        onComplete={onDecorateComplete}
                        onBack={() => setPage('camera')}
                    />
                )}
                {page === 'download' && (
                    <DownloadPage
                        finalImage={finalImage}
                        onRetake={() => startCapture(photoCount)}
                        onHome={goHome}
                    />
                )}
            </div>
        </>
    )
}

export default App
