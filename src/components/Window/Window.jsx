import React, { useState } from 'react';
import WindowControls from '../WindowControls/WindowControls';
import ChromeTopBar from '../ChromeTopBar/ChromeTopBar';
import styles from './Window.module.css';

const Window = () => {
  const [tabs, setTabs] = useState([
    { title: 'Example.com' },
    { title: 'New Tab' },
    { title: 'GitHub' }
  ]);
  const [activeTab, setActiveTab] = useState(0);

  const handleTabClose = (index) => {
    if (tabs.length > 1) {
      const newTabs = tabs.filter((_, i) => i !== index);
      setTabs(newTabs);
      if (activeTab === index) {
        setActiveTab(Math.max(0, index - 1));
      } else if (activeTab > index) {
        setActiveTab(activeTab - 1);
      }
    }
  };

  return (
    <div className={styles.window}>
      <WindowControls />
      <ChromeTopBar 
        tabs={tabs}
        activeTab={activeTab}
        onTabClick={setActiveTab}
        onTabClose={handleTabClose}
      />
      <div className={styles.contentArea}>
        <h2 className={styles.google}>GOOGLE</h2>
        <input type="text" className={styles.inp1} placeholder='Search Google or type a URL' />
              <span className={styles.IGlass}><i class="fa-solid fa-magnifying-glass"></i></span>
              <span className={styles.IMike}><i class="fa-solid fa-microphone"></i></span>
              <span className={styles.ICamera}><i class="fa-solid fa-camera"></i></span>
        {/* <p>Currently viewing: {tabs[activeTab]?.title}</p> */}
      </div>
    </div>
  );
};

export default Window;