import styles from '../css/apps.module.css';
import { appsData } from '../data/appsData';
import { useNavigate } from 'react-router-dom';

export default function AppsPage() {
  const navigate = useNavigate();

  return (
    <div className={styles.page}>
      <h1 className={styles.title}>Our Applications</h1>
      <p className={styles.subtitle}>
        Explore our apps designed to make your work smarter and faster.
      </p>

      <div className={styles.appsGrid}>
        {appsData.map((app) => (
          <div
            className={styles.appCard}
            key={app.id}
            onClick={() => navigate(app.link)}
          >
            <div className={styles.imgWrapper}>
              <img src={app.img} alt={app.title} />
            </div>
            <h3 className={styles.appTitle}>{app.title}</h3>
            <p className={styles.appDescription}>{app.description}</p>
          </div>
        ))}
      </div>
    </div>
  );
}
