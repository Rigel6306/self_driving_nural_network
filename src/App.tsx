import { useEffect, useRef } from 'react'
import './App.css'
import Car from './model/carModel'
import Road from './model/road'

function App() {
  const canvasRef = useRef<HTMLCanvasElement | null>(null)

  useEffect(() => {
    const canvas = canvasRef.current
    if (!canvas) return

    const ctx = canvas.getContext('2d')
    if (!ctx) return

    // Initialize car and road
    const car = new Car(100, 350, 30, 50)
    const road = new Road(100, canvas.width, 3)

    const animate = () => {
      // Clear canvas each frame without resetting state
      ctx.clearRect(0, 0, canvas.width, canvas.height)

      // Redraw road and car every frame
      road.draw(ctx)
      car.update()
      car.draw(ctx)

      requestAnimationFrame(animate)
    }

    animate()
  }, [])

  return (
    <div className="container">
      <canvas
        width={200}
        height={600}
        ref={canvasRef}
        id="roadCanvas"
        className="bg-amber-50"
      ></canvas>
    </div>
  )
}

export default App
