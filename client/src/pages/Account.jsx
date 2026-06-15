import ProfileCard from '../components/ProfileCard';
import { useAuth } from '../context/AuthContext';
import styles from './Account.module.css';

function Account() {
  const { currentUser } = useAuth();

  return (
    <main className={styles.page}>
      <header className={styles.header}>
        <h1 className={styles.title}>Welcome to PopX</h1>
      </header>

      {currentUser ? <ProfileCard user={currentUser} /> : null}

      <div className={styles.emptyArea} aria-hidden="true" />
    </main>
  );
}

export default Account;

