import React from 'react';
import styles from './NavIcons.module.css';

const NavIcons = () => {
  return (
    <div className={styles.navIcons}>
      <button className={styles.navBtn} title="Back"><i className="fa-solid fa-arrow-left"></i>
</button>
      <button className={`${styles.navBtn} ${styles.disabled}`} title="Forward"><i className="fa-solid fa-arrow-right"></i>
</button>
      <button className={`${styles.navBtn} ${styles.RefrestBtn}`} title="Refresh"><i className="fa-solid fa-rotate-right"></i></button>
    </div>
  );
};

export default NavIcons;