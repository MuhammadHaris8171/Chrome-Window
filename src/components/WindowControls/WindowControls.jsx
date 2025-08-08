import React from 'react';
import styles from './WindowControls.module.css';

const WindowControls = () => {
  return (
    <div className={styles.windowControls}>
      <button className={`${styles.controlBtn} ${styles.minimize}`} title="Minimize">
        −
      </button>
      <button className={`${styles.controlBtn} ${styles.maximize}`} title="Maximize">
        □
      </button>
      <button className={`${styles.controlBtn} ${styles.close}`} title="Close">
        ×
      </button>
    </div>
  );
};

export default WindowControls;