import { useState, useEffect, useCallback } from 'react';
import { ChevronLeft, ChevronRight } from 'lucide-react';

const slides = [
  {
    id: 1,
    title: 'Nutrición Premium para tu Perro',
    subtitle: 'Los mejores alimentos de marcas reconocidas mundialmente',
    cta: 'Ver Productos',
    image: 'https://images.pexels.com/photos/1108099/pexels-photo-1108099.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750',
    bg: 'linear-gradient(135deg, #5DADE2 0%, #2E86C1 100%)',
  },
  {
    id: 2,
    title: 'Todo para tu Gatito',
    subtitle: 'Accesorios, alimentos y más para el confort de tu felino',
    cta: 'Explorar Gatos',
    image: 'https://images.pexels.com/photos/1741205/pexels-photo-1741205.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750',
    bg: 'linear-gradient(135deg, #FFA726 0%, #FB8C00 100%)',
  },
  {
    id: 3,
    title: 'Ofertas Especiales',
    subtitle: 'Hasta 40% de descuento en productos seleccionados',
    cta: 'Ver Ofertas',
    image: 'https://images.pexels.com/photos/4587994/pexels-photo-4587994.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750',
    bg: 'linear-gradient(135deg, #c4e883 0%, #8BC34A 100%)',
  },
  {
    id: 4,
    title: 'Cuida la Salud de tu Mascota',
    subtitle: 'Vitaminas, suplementos y productos de salud',
    cta: 'Ver Salud',
    image: 'https://images.pexels.com/photos/3687770/pexels-photo-3687770.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750',
    bg: 'linear-gradient(135deg, #5DADE2 0%, #c4e883 100%)',
  },
  {
    id: 5,
    title: 'Accesorios y Juguetes',
    subtitle: 'Mantén a tu mascota feliz y entretenida',
    cta: 'Ver Accesorios',
    image: 'https://images.pexels.com/photos/1543793/pexels-photo-1543793.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750',
    bg: 'linear-gradient(135deg, #FFA726 0%, #5DADE2 100%)',
  },
];

export default function MainCarousel() {
  const [current, setCurrent] = useState(0);
  const [transitioning, setTransitioning] = useState(false);

  const next = useCallback(() => {
    if (transitioning) return;
    setTransitioning(true);
    setTimeout(() => {
      setCurrent(c => (c + 1) % slides.length);
      setTransitioning(false);
    }, 300);
  }, [transitioning]);

  const prev = useCallback(() => {
    if (transitioning) return;
    setTransitioning(true);
    setTimeout(() => {
      setCurrent(c => (c - 1 + slides.length) % slides.length);
      setTransitioning(false);
    }, 300);
  }, [transitioning]);

  useEffect(() => {
    const timer = setInterval(next, 5000);
    return () => clearInterval(timer);
  }, [next]);

  const slide = slides[current];

  return (
    <div className="relative h-64 sm:h-80 md:h-96 lg:h-[450px] overflow-hidden rounded-2xl mx-4 mt-4 shadow-xl">
      <div
        className={`absolute inset-0 transition-opacity duration-300 ${transitioning ? 'opacity-0' : 'opacity-100'}`}
        style={{ background: slide.bg }}
      >
        <img
          src={slide.image}
          alt={slide.title}
          className="absolute inset-0 w-full h-full object-cover mix-blend-overlay opacity-40"
          loading="lazy"
        />
        <div className="absolute inset-0 flex flex-col justify-center px-8 md:px-16 max-w-2xl">
          <h2 className="text-2xl sm:text-3xl md:text-4xl lg:text-5xl font-extrabold text-white mb-3 leading-tight drop-shadow-lg">
            {slide.title}
          </h2>
          <p className="text-sm sm:text-base md:text-lg text-white/90 mb-6 drop-shadow">
            {slide.subtitle}
          </p>
          <button className="self-start px-6 py-2.5 bg-white rounded-full font-semibold text-sm transition-transform hover:scale-105 shadow-lg"
            style={{ color: '#5DADE2' }}>
            {slide.cta}
          </button>
        </div>
      </div>

      {/* Controls */}
      <button onClick={prev}
        className="absolute left-3 top-1/2 -translate-y-1/2 w-10 h-10 bg-white/80 rounded-full flex items-center justify-center shadow-lg hover:bg-white transition-colors">
        <ChevronLeft size={20} style={{ color: '#5DADE2' }} />
      </button>
      <button onClick={next}
        className="absolute right-3 top-1/2 -translate-y-1/2 w-10 h-10 bg-white/80 rounded-full flex items-center justify-center shadow-lg hover:bg-white transition-colors">
        <ChevronRight size={20} style={{ color: '#5DADE2' }} />
      </button>

      {/* Dots */}
      <div className="absolute bottom-4 left-1/2 -translate-x-1/2 flex gap-2">
        {slides.map((_, i) => (
          <button
            key={i}
            onClick={() => setCurrent(i)}
            className={`rounded-full transition-all ${i === current ? 'w-8 h-2.5 bg-white' : 'w-2.5 h-2.5 bg-white/50'}`}
          />
        ))}
      </div>
    </div>
  );
}
