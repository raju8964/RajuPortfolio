import React from 'react';
import { createRoot } from 'react-dom/client';
import Lanyard from './components/Lanyard.jsx';

function initLanyard() {
  const container = document.getElementById('lanyard-root');
  if (container) {
    const root = createRoot(container);
    root.render(<Lanyard />);
  }
}

if (document.readyState === 'loading') {
  document.addEventListener('DOMContentLoaded', initLanyard);
} else {
  initLanyard();
}
