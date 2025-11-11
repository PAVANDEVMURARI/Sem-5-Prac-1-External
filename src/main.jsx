import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import './index.css';
import App from './App.jsx';

// Ye file app ko browser mein render karti hai
// HTML mein 'root' id wala element dhoondte hain
const rootElement = document.getElementById('root');

// React app ko create karte hain
const root = createRoot(rootElement);

// App component ko render karte hain
root.render(
  <StrictMode>
    <App />
  </StrictMode>
);
