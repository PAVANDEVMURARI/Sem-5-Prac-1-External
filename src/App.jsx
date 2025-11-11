import React from 'react';
import NewsHeadlines from './components/NewsHeadlines';
import './App.css';

// Ye sabse main component hai - yahan se app start hoti hai
function App() {
  return (
    <div className="app">
      {/* NewsHeadlines component ko dikhao */}
      <NewsHeadlines />
    </div>
  );
}

export default App;