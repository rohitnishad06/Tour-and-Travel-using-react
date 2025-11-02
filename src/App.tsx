import './App.css';
import { Route, Routes } from 'react-router-dom';
import Home from './routes/home/Home';
import About from './routes/about/About';
import Service from './routes/services/Service';
import Contact from './routes/contact/Contact';

function App() {
  return (
    <div className="App">
     <Routes>
      <Route path='/' element={<Home/>}/>
      <Route path='/about' element={<About/>}/>
      <Route path='/destination' element={<Service/>}/>
      <Route path='/contact' element={<Contact/>}/>
     </Routes>
      
    </div>
  );
}

export default App;
