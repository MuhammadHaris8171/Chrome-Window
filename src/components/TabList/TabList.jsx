import React from 'react';
import Tab from '../Tab/Tab';
import styles from './TabList.module.css';

const TabList = ({ tabs, activeTab, onTabClick, onTabClose }) => {
  return (
    <div className={styles.tabList}>
      {tabs.map((tab, index) => (
        <Tab
          key={index}
          className={`${styles.tab1}`}
          title={tab.title}
          isActive={activeTab === index}
          onClick={() => onTabClick(index)}
          onClose={() => onTabClose(index)}
        />
      ))}
      <button className={styles.newTabBtn} title="New tab">+</button>
    </div>
  );
};

export default TabList;