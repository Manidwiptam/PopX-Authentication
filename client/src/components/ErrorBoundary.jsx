import React from 'react';
import styles from './ErrorBoundary.module.css';

class ErrorBoundary extends React.Component {
  constructor(props) {
    super(props);
    this.state = { hasError: false, errorMessage: '' };
  }

  static getDerivedStateFromError(error) {
    return {
      hasError: true,
      errorMessage: error?.message || 'Something unexpected happened.'
    };
  }

  render() {
    if (this.state.hasError) {
      return (
        <div className={styles.fallback}>
          <h1 className={styles.title}>PopX hit a rendering issue</h1>
          <p className={styles.message}>{this.state.errorMessage}</p>
          <p className={styles.helpText}>Refresh the page after the latest code finishes loading.</p>
        </div>
      );
    }

    return this.props.children;
  }
}

export default ErrorBoundary;

