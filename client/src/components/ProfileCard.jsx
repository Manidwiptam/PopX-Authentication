import { HiOutlineCamera } from 'react-icons/hi2';
import himmel from '../assets/Himmel.webp';
import fireren from '../assets/Frieren.webp';
import styles from './ProfileCard.module.css';

function ProfileCard({ user }) {
  const chosenKey = (user.profileImage || '').toLowerCase();
  const imageFor = chosenKey === 'himmel' ? himmel : chosenKey === 'fireren' ? fireren : himmel;

  return (
    <section className={styles.card}>
      <div className={styles.profileRow}>
        <div className={styles.avatarWrap}>
          <img className={styles.avatar} src={imageFor} alt={`${user.fullName} profile avatar`} />
          <span className={styles.cameraBadge} aria-hidden="true">
            <HiOutlineCamera size={12} />
          </span>
        </div>
        <div className={styles.identity}>
          <h2 className={styles.name}>{user.fullName}</h2>
          <p className={styles.email}>{user.email}</p>
        </div>
      </div>
      <p className={styles.description}>Welcome to PopX</p>
    </section>
  );
}

export default ProfileCard;

