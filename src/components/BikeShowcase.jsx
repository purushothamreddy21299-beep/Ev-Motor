import { useEffect, useState } from 'react';
import './BikeShowcase.css';

const bikeViews = [
  {
    image: '/images/bikes/royal left ev.jpg',
    description: 'Royal Enfield Flying Flea, left-side view',
    label: 'Left profile',
  },
  {
    image: '/images/bikes/royal ev fornt side.jpg',
    description: 'Royal Enfield Flying Flea, front-side view',
    label: 'Front detail',
  },
  {
    image: '/images/bikes/royal ev right.jpg',
    description: 'Royal Enfield Flying Flea, right-side view',
    label: 'Right profile',
  },
];

function BikeShowcase() {
  const [activeView, setActiveView] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setActiveView((current) => (current + 1) % bikeViews.length);
    }, 4500);

    return () => clearInterval(timer);
  }, []);

  return (
    <div className="bike-showcase">
      <img
        key={bikeViews[activeView].image}
        className="bike-showcase-image"
        src={bikeViews[activeView].image}
        alt={bikeViews[activeView].description}
      />

      <div className="bike-showcase-caption">
        <span>{bikeViews[activeView].label}</span>

        <div className="bike-showcase-dots" aria-label="Choose bike view">
          {bikeViews.map((view, index) => (
            <button
              key={view.image}
              className={index === activeView ? 'active' : ''}
              onClick={() => setActiveView(index)}
              aria-label={`Show ${view.label}`}
            />
          ))}
        </div>
      </div>
    </div>
  );
}

export default BikeShowcase;