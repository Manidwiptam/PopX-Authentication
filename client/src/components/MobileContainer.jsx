import styles from './MobileContainer.module.css';

function MobileContainer({ children }) {
  return (
    <div className={styles.viewport}>
      <div className={styles.shell}>
        <div className={styles.screen}>{children}</div>
      </div>
    </div>
  );
}

export default MobileContainer;

