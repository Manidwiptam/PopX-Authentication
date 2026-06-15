import { useNavigate } from 'react-router-dom';
import Button from '../components/Button';
import styles from './Landing.module.css';

function Landing() {
  const navigate = useNavigate();

  return (
    <main className={styles.page}>
      <div className={styles.illustration} aria-hidden="true">
        <span className={`${styles.bubble} ${styles.bubbleOne}`} />
        <span className={`${styles.bubble} ${styles.bubbleTwo}`} />
        <span className={`${styles.bubble} ${styles.bubbleThree}`} />
        <span className={`${styles.bubble} ${styles.bubbleFour}`} />
        <span className={`${styles.spark} ${styles.sparkOne}`} />
        <span className={`${styles.spark} ${styles.sparkTwo}`} />
        <span className={`${styles.spark} ${styles.sparkThree}`} />
      </div>

      <div className={styles.content}>
        <div>
          <h1 className={styles.title}>Welcome to PopX</h1>
          <p className={styles.subtitle}>
            Lorem ipsum dolor sit amet, consectetur adipiscing elit.
          </p>
        </div>

        <div className={styles.actions}>
          <Button onClick={() => navigate('/register')}>Create Account</Button>
          <Button variant="secondary" onClick={() => navigate('/login')}>
            Already Registered? Login
          </Button>
        </div>
      </div>
    </main>
  );
}

export default Landing;

