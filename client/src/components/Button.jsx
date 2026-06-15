import styles from './Button.module.css';

function Button({
  children,
  type = 'button',
  variant = 'primary',
  fullWidth = true,
  isLoading = false,
  disabled = false,
  ...props
}) {
  return (
    <button
      type={type}
      className={`${styles.button} ${styles[variant]} ${fullWidth ? styles.fullWidth : ''}`}
      disabled={disabled || isLoading}
      {...props}
    >
      {isLoading ? 'Please wait...' : children}
    </button>
  );
}

export default Button;

