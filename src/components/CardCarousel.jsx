import { useMemo, useState } from 'react';

export default function CardCarousel({ items = [] }) {
  const [current, setCurrent] = useState(0);
  const perSlide = 4;
  const slides = useMemo(() => {
    const result = [];
    for (let i = 0; i < items.length; i += perSlide) {
      result.push(items.slice(i, i + perSlide));
    }
    return result;
  }, [items]);

  if (!items.length) return null;

  const next = () => setCurrent((value) => (value + 1 >= slides.length ? 0 : value + 1));
  const prev = () => setCurrent((value) => (value - 1 < 0 ? slides.length - 1 : value - 1));

  return (
    <div className="fc-carousel">
      <button className="fc-carousel__arrow fc-carousel__arrow--prev" onClick={prev} aria-label="Anterior">‹</button>
      <div className="fc-carousel__viewport">
        <div className="fc-carousel__track" style={{ transform: `translateX(-${current * 100}%)` }}>
          {slides.map((slide, index) => (
            <div className="fc-carousel__slide" key={index}>
              {slide.map((item) => (
                <article className="fc-product-card" key={item.title}>
                  {item.image && <img src={item.image} alt={item.title} />}
                  <div>
                    <h3>{item.title}</h3>
                    <p>{item.description}</p>
                  </div>
                </article>
              ))}
            </div>
          ))}
        </div>
      </div>
      <button className="fc-carousel__arrow fc-carousel__arrow--next" onClick={next} aria-label="Siguiente">›</button>
      <div className="fc-carousel__bullets">
        {slides.map((_, index) => (
          <button key={index} className={current === index ? 'is-active' : ''} onClick={() => setCurrent(index)} aria-label={`Ir al slide ${index + 1}`} />
        ))}
      </div>
    </div>
  );
}
