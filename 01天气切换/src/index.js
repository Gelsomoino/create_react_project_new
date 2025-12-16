import React from 'react';
import ReactDOM from 'react-dom/client';  // ✅ 注意：从 'react-dom/client' 导入
import App from './App';

const root = ReactDOM.createRoot(document.getElementById('root'));
root.render(<App />);