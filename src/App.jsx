import React from 'react';
import Window from './components/Window/Window';
import styles from './App.module.css';

import '@fortawesome/fontawesome-free/css/all.min.css';
function App() {
  return (
    <div className={styles.App}>
      <Window />
    </div>
  );
}

export default App;