import { useEffect, useState } from 'react';
import styles from '../css/home.module.css';

interface CarouselItem {
  id: string;
  imageUrl: string;
  alt?: string;
  title: string;
  description: string;
}

export default function HomePage() {
  const [carouselItems, setCarouselItems] = useState<CarouselItem[]>([]);

  useEffect(() => {
    // Simulating API fetch
    setTimeout(() => {
      setCarouselItems([
        {
          id: '1',
          imageUrl: '/assets/project.png',
          alt: 'Slide 1',
          title: 'Project Manager',
          description:
            'Manage your projects efficiently with real-time collaboration and tracking. Sleek dashboard with advanced analytics.Manage your projects efficiently with real-time collaboration and tracking. Sleek dashboard with advanced analytics.Manage your projects efficiently with real-time collaboration and tracking. Sleek dashboard with advanced analytics.Manage your projects efficiently with real-time collaboration and tracking. Sleek dashboard with advanced analytics.Manage your projects efficiently with real-time collaboration and tracking. Sleek dashboard with advanced analytics.Manage your projects efficiently with real-time collaboration and tracking. Sleek dashboard with advanced analytics.Manage your projects efficiently with real-time collaboration and tracking. Sleek dashboard with advanced analytics.',
        },
        {
          id: '2',
          imageUrl: '/assets/form.png',
          alt: 'Slide 2',
          title: 'Form Builder',
          description:
            'Create forms instantly with drag-and-drop interface. Collect responses and analyze data with built-in charts.',
        },
      ]);
    }, 500);
  }, []);

  if (!carouselItems.length)
    return <div className={styles.page}>Loading...</div>;

  return (
    <div className={styles.page}>
      <div>
        <div
          id="homeCarousel"
          className="carousel slide carousel-fade"
          data-bs-ride="carousel"
          data-bs-interval="4000"
          data-bs-pause="hover"
        >
          <div className="carousel-inner">
            {carouselItems.map((item, index) => (
              <div
                key={item.id}
                className={`carousel-item ${index === 0 ? 'active' : ''}`}
              >
                {/* Card wrapper */}
                <div>
                  <div className={styles.carouselContent}>
                    {/* Left: Image */}
                    <div className={styles.carouselImageWrapper}>
                      <img
                        src={item.imageUrl}
                        alt={item.alt || `slide-${index + 1}`}
                        className={styles.carouselImage}
                      />
                    </div>

                    {/* Right: Description */}
                    <div className={styles.productInfo}>
                      <h3 className={styles.productTitle}>{item.title}</h3>
                      <p className={styles.productDescription}>
                        {item.description}
                      </p>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>

          {/* Previous */}
          <button
            className={`carousel-control-prev ${styles.control}`}
            type="button"
            data-bs-target="#homeCarousel"
            data-bs-slide="prev"
          >
            <span className={styles.arrow}>&#10094;</span>
          </button>

          {/* Next */}
          <button
            className={`carousel-control-next ${styles.control}`}
            type="button"
            data-bs-target="#homeCarousel"
            data-bs-slide="next"
          >
            <span className={styles.arrow}>&#10095;</span>
          </button>
        </div>
      </div>
    </div>
  );
}
