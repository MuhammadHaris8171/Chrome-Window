import React from 'react';
import TabList from '../TabList/TabList';
import NavIcons from '../NavIcons/NavIcons';
import AddressBar from '../AddressBar/AddressBar';
import ActionIcons from '../ActionIcons/ActionIcons';
import styles from './ChromeTopBar.module.css';

const ChromeTopBar = ({ tabs, activeTab, onTabClick, onTabClose }) => {
  return (
    <div className={styles.chromeTopBar}>
      <TabList 
        tabs={tabs} 
        activeTab={activeTab} 
        onTabClick={onTabClick}
        onTabClose={onTabClose}
      />
      <div className={styles.chromeNavSection}>
        <NavIcons />
        <AddressBar />
        <ActionIcons />
      </div>
    </div>
  );
};

export default ChromeTopBar;