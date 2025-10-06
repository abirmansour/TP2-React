
import React from 'react';
import WelcomeMessage from './WelcomeMessage';
import Counter from './Counter';

function App() {
  return (
    <div style={{ textAlign: 'center', marginTop: '50px' }}>
      <h1>TP 2 : Composants Fonctionnels avec Hooks 🧩</h1>
      <WelcomeMessage name="Abir" />
      <Counter />
    </div>
  );
}

export default App;
