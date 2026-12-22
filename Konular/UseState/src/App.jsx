import { useState } from 'react'
import heroImg from './assets/hero.png'
import reactLogo from './assets/react.svg'
import viteLogo from './assets/vite.svg'
import './App.css'

function App() {
  const [value, setValue] = useState(0);
  return  <div className="App">
    Mehmet Emin ACAR
    <button onClick={() => setValue(value + 1)}>Kurs Ekle</button>
    <div> Kurs sayısı: {value}</div>
    </div>;
}

export default App;
