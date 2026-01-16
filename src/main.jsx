import React from 'react';
import ReactDOM from 'react-dom/client';
import { BrowserRouter } from 'react-router-dom';
import App from './App';
import './index.css';
import { UserProgressProvider } from './context/UserProgressContext';

ReactDOM.createRoot(document.getElementById('root')).render(
  <React.StrictMode>
    <BrowserRouter basename="/CodeQuest">
      <UserProgressProvider>
        <App />
      </UserProgressProvider>
    </BrowserRouter>
  </React.StrictMode>
);
