import React, { useRef, useEffect } from 'react';
import gsap from 'gsap';
import './ChromaGrid.css';

const ChromaGrid = ({ items, radius, damping, ease, columns, rows }) => {
  const gridRef = useRef(null);
  const cardsRef = useRef([]);

  useEffect(() => {
    const grid = gridRef.current;
    const cards = cardsRef.current;

    const onMouseMove = (e) => {
      const { clientX, clientY } = e;
      const { top, left, width, height } = grid.getBoundingClientRect();
      const x = clientX - (left + width / 2);
      const y = clientY - (top + height / 2);

      cards.forEach((card) => {
        const dx = card.offsetLeft + card.offsetWidth / 2 - width / 2;
        const dy = card.offsetTop + card.offsetHeight / 2 - height / 2;
        const distance = Math.sqrt(Math.pow(dx - x, 2) + Math.pow(dy - y, 2));

        let newX = (x - dx) * (distance / radius);
        let newY = (y - dy) * (distance / radius);

        gsap.to(card, {
          x: newX,
          y: newY,
          duration: damping,
          ease: ease,
        });
      });
    };

    const onMouseLeave = () => {
      cards.forEach((card) => {
        gsap.to(card, {
          x: 0,
          y: 0,
          duration: damping,
          ease: ease,
        });
      });
    };

    grid.addEventListener('mousemove', onMouseMove);
    grid.addEventListener('mouseleave', onMouseLeave);

    return () => {
      grid.removeEventListener('mousemove', onMouseMove);
      grid.removeEventListener('mouseleave', onMouseLeave);
    };
  }, [radius, damping, ease]);

  return (
    <div className="chroma-grid-container">
      <div
        ref={gridRef}
        className="chroma-grid"
        style={{
          gridTemplateColumns: `repeat(${columns}, 1fr)`,
          gridTemplateRows: `repeat(${rows}, 1fr)`,
        }}
      >
        {items.map((item, index) => (
          <a
            key={index}
            ref={(el) => (cardsRef.current[index] = el)}
            className="chroma-card"
            href={item.url}
            target="_blank"
            rel="noopener noreferrer"
            style={{
              '--border-color': item.borderColor,
              '--gradient': item.gradient,
            }}
          >
            <div className="chroma-card-image-container">
              <img src={item.image} alt={item.title} className="chroma-card-image" />
            </div>
            <div className="chroma-card-content">
              <h3 className="chroma-card-title">{item.title}</h3>
              <p className="chroma-card-subtitle">{item.subtitle}</p>
              <p className="chroma-card-handle">{item.handle}</p>
            </div>
          </a>
        ))}
      </div>
    </div>
  );
};

export default ChromaGrid;
