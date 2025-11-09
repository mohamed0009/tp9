import React from 'react';
import CompteList from './components/CompteList';
import CompteForm from './components/CompteForm';
import './App.css';

function App() {
  return (
    <div className="App">
      <nav className="navbar navbar-dark bg-dark">
        <div className="container-fluid">
          <span className="navbar-brand mb-0 h1">Gestion des Comptes</span>
        </div>
      </nav>
      <CompteForm />
      <CompteList />
    </div>
  );
}

export default App;
