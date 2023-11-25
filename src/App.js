import './App.css';
import Front from './Front/Front';
import React,{useEffect,useState} from 'react';
import { BrowserRouter, Route, Routes } from "react-router-dom";
import Admin from './Admin/Admin'
import Login from './Login/Login'
import Signup from './SignUp/Signup'
import Home from './PAGES/Home'
import Room from './PAGES/Room'
import AC from './Rooms/AC';
import Nonac from './Rooms/Nonac';
import Deluxe from './Rooms/Deluxe';
import Suite from './Rooms/Suite';
import Dinning from './Dinning/Dinning';
import Photos from './Photos/Photos';
import Contact from './Contact/Contact';
import Wedding from './Wedding/Wedding';
import Aroom from './Apages/Aroom';
import Aprice from './Apages/Aprice';
import Amessage from './Apages/Amessage';
import Loader from './Loader/Loader';

function App() {
  const [loading, setLoading] = useState(true);
  useEffect(() => {
    const fetchData = async () => {
      setTimeout(() => {
        setLoading(false); 
      }, 2000);
    };
    fetchData();
  }, []);
  return (
    <div className="App">
        {loading ? (
        <Loader />
      ) : (
      <BrowserRouter>
        <Routes>
          <Route path="/" element={<Front />} />
          <Route path="Admin" element={<Admin />} />
          <Route path="Login" element={<Login/>}/>
          <Route path="Signup" element={<Signup/>}/>
          <Route path="Login" element={<Signup/>}/>
          <Route path="Home" element={<Home/>}/>
          <Route path="Room" element={<Room/>}/>
          <Route path="Rooms" element={<AC/>}/>
          <Route path="Nonac" element={<Nonac/>}/>
          <Route path="Deluxe" element={<Deluxe/>}/>
          <Route path="Suite" element={<Suite/>}/>
          <Route path="Dinning" element={<Dinning/>}/>
          <Route path="Photos" element={<Photos/>}/>
          <Route path="Contact" element={<Contact/>}/>
          <Route path="Wedding" element={<Wedding/>}/>
          <Route path="Front" element={<Front />} />
          <Route path="Aroom" element={<Aroom />} />
          <Route path="Aprice" element={<Aprice />} />
          <Route path="Amessage" element={<Amessage />} />
        </Routes>
      </BrowserRouter>
       )}
    </div>
  );
}

export default App;
