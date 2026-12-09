
import React, { useEffect, useRef } from 'react'

const Dotbackground = () => {
  const canvasRef = useRef(null)

  useEffect(() => {
    const canvas = canvasRef.current
    const ctx = canvas.getContext('2d', { alpha: true })

    const noiseCanvas = document.createElement('canvas')
    const noiseCtx = noiseCanvas.getContext('2d')

    let animationId
    let lastFrame = 0

    const resize = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, 1.5)

      canvas.width = window.innerWidth * dpr
      canvas.height = window.innerHeight * dpr

      ctx.setTransform(dpr, 0, 0, dpr, 0, 0)

      canvas.style.width = '100%'
      canvas.style.height = '100%'
    }

    // Generate noise only once
    const createNoise = () => {
      noiseCanvas.width = 250
      noiseCanvas.height = 250

      const imageData = noiseCtx.createImageData(250, 250)
      const data = imageData.data

      for (let i = 0; i < data.length; i += 4) {
        const value = Math.random() * 255

        data[i] = value
        data[i + 1] = value
        data[i + 2] = value
        data[i + 3] = 65
      }

      noiseCtx.putImageData(imageData, 0, 0)
    }

    const animate = (time) => {
      animationId = requestAnimationFrame(animate)

      // Only update 12 times per second
      if (time - lastFrame < 83) return

      lastFrame = time

      const width = window.innerWidth
      const height = window.innerHeight

      ctx.clearRect(0, 0, width, height)

      ctx.globalAlpha = 0.22

      ctx.drawImage(
        noiseCanvas,
        0, 0, 250, 250,
        0, 0, width, height
      )

      ctx.globalAlpha = 1
    }

    resize()
    createNoise()

    window.addEventListener('resize', resize)

    animationId = requestAnimationFrame(animate)

    return () => {
      cancelAnimationFrame(animationId)
      window.removeEventListener('resize', resize)
    }
  }, [])

  return (
    <div className="fixed inset-0 z-0 pointer-events-none overflow-hidden bg-[#f6f4f4]">
      <canvas
        ref={canvasRef}
        className="absolute inset-0 w-full h-full opacity-70"
      />

      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,transparent_45%,rgba(110,100,100,0.09)_100%)] shadow-[inset_0_0_100px_rgba(100,90,90,0.10)]" />
    </div>
  )
}

export default Dotbackground