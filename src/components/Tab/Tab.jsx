import React from 'react';
import styles from './Tab.module.css';

const Tab = ({ title, isActive, onClick, onClose }) => {
  return (
    <div className={`${styles.tab} ${isActive ? styles.active : ''}`} onClick={onClick}>
      <span className={styles.tabTitle}>{title}</span>
      <button 
        className={styles.tabClose} 
        onClick={(e) => { 
          e.stopPropagation(); 
          onClose(); 
        }}
      >
        ×
      </button>
    </div>
  );
};

export default Tab;