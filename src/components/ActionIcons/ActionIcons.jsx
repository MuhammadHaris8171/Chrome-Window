import React from 'react';
import styles from './ActionIcons.module.css';

const ActionIcons = () => {
  return (
    <div className={styles.actionIcons}>
      {/* <button className={styles.actionBtn} title="Secure">🔒</button> */}
      <button className={`${styles.actionBtn} ${styles.Bookmark}`} title="Bookmark">☆</button>
      <button className={`${styles.actionBtn} ${styles.Extension}`} title="Bookmark"><i className="fa-regular fa-clipboard"></i> </button>
      <button className={`${styles.actionBtn} ${styles.profile}`} title="Menu"><i class="fa-solid fa-user"></i></button>
      <button className={`${styles.actionBtn} ${styles.menu}`} title="Menu">⋮</button>
    </div>
  );
};

export default ActionIcons;