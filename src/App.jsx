import React, { useState } from 'react';
import './App.css';
import Navbar from './components/Navbar';
import LandingPage from './components/LandingPage';
import MLConcepts from './components/MLConcepts';
import Algorithms from './components/Algorithms';

function App() {
  const [currentSection, setCurrentSection] = useState('landing');

  const renderSection = () => {
    switch (currentSection) {
      case 'landing':
        return <LandingPage onNavigate={setCurrentSection} />;
      case 'concepts':
        return <MLConcepts />;
      case 'algorithms':
        return <Algorithms />;
      default:
        return <LandingPage onNavigate={setCurrentSection} />;
    }
  };

  return (
    <div className="App">
      <Navbar currentSection={currentSection} onNavigate={setCurrentSection} />
      <main className="main-content">
        {renderSection()}
      </main>
    </div>
  );
}

export default App;
