import "./img-slider.scss"
import { useCallback, useEffect, useRef, useState } from "react"

interface ImageSliderEl {
  src: string
  title?: string
}

function ImgSlider({
  images,
  delay = 5000,
}: {
  images: ImageSliderEl[]
  delay?: number
}) {
  const [counter, setCounter] = useState(0)
  const intervalRef = useRef<number>(0)

  const startTimer = useCallback(() => {
    if (intervalRef.current) {
      clearInterval(intervalRef.current)
    }

    intervalRef.current = setInterval(() => {
      setCounter(prev => (prev + 1) % images.length)
    }, delay)
  }, [delay, images])

  useEffect(() => {
    startTimer()
    return () => clearInterval(intervalRef.current)
  }, [startTimer])

  const slide = (step: number) => {
    setCounter(prev => {
      const idx = (prev + step) % images.length
      return idx < 0 ? images.length - 1 : idx
    })

    startTimer()
  }

  return (
    <div className="img-slider">
      <div className="img-slider__images">
        <button
          onClick={() => slide(-1)}
          className="img-slider__images__arrow img-slider__images__arrow--left"
        >
          <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24">
            <path d="M8.03,22L6.25,20.23L14.48,12L6.25,3.77L8.03,2l10,10l-10,10Z"></path>
          </svg>
        </button>
        <div className="img-slider__images__inner">
          {images.map((img, i) => (
            <div
              className={
                "img-slider__images__inner__img" +
                (i == counter ? " active" : "")
              }
              key={i}
            >
              <img src={img.src} alt={img.title} />
              <div className="img-slider__images__inner__title">
                {img.title}
              </div>
            </div>
          ))}
        </div>
        <button onClick={() => slide(1)} className="img-slider__images__arrow">
          <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24">
            <path d="M8.03,22L6.25,20.23L14.48,12L6.25,3.77L8.03,2l10,10l-10,10Z"></path>
          </svg>
        </button>
      </div>
      <div
        className="img-slider__dots"
        style={{ "--dur": delay } as React.CSSProperties}
      >
        {images.map((_, i) => (
          <div
            className={
              "img-slider__dots__dot" + (i == counter ? " active" : "")
            }
            key={i}
          ></div>
        ))}
      </div>
    </div>
  )
}

export default ImgSlider
