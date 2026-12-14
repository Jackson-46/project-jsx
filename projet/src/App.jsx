import { useState } from 'react'
import heroImage from './assets/image 1.avif';
import Navbar from './compents/Navbar';
import './App.css'
import Pls from './compents/pls';
import myImage from './assets/image 2.jpg';
import White from './compents/white';
import Dls from './compents/dls';
import Green from './compents/green';


function App(){
  const [count, setCount] = useState(0)

  return (
    <div class="app">
      <Navbar />
      <Pls />
      <White />
      <Dls />
      <Green />
    </div>
  )
}

export default App
