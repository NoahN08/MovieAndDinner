import React from 'react';
import './App.css';

function App() {
  return (
    <div className="app">
      <div className="container">
        <h1>Welcome to <strong>Dinner & a Movie Matcher</strong></h1>
        <p>Hello World!</p>
        <button onClick={() => alert('Environment is working! 🚀')}>
          Click to Test
        </button>
      </div>
    </div>
  );
}

export default App;