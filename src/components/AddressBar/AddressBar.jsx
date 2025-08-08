import React from 'react';
import styles from './AddressBar.module.css';

const AddressBar = () => {
  return (
    <div className={styles.addressBarContainer}>
      <input 
        type="text" 
        className={styles.addressBar} 
        placeholder="https://example.com"
        defaultValue="https://example.com"
      />

      <span className={styles.I}>i</span>
    </div>
  );
};

export default AddressBar;