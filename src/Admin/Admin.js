import React from 'react'
import { useState } from 'react';
import './Admin.css';
import AD1 from '../images/AD1.webp'
import LockIcon from "@mui/icons-material/Lock";
import PersonIcon from "@mui/icons-material/Person";
import AccountCircleIcon from '@mui/icons-material/AccountCircle';
import { useNavigate } from 'react-router-dom';

function Admin() {
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const handleAdmin = () => {
    console.log('Username:', username);
    console.log('Password:', password);
  };
  const navigate = useNavigate();
  return (
    <div className='adback'>
      <img src={AD1}></img>
      <div className='login0'>
        <div className='box0'>
          <form className='fo'>
            <AccountCircleIcon className='Aicon' sx={{ fontSize: 150 }} />
            <div className='but psw'>
              <PersonIcon id='PI' />
              <input className='pa1' type='text' value={username} placeholder='Enter UserName' onChange={(e) => setUsername(e.target.value)}></input>
            </div>
            <br />
            <div className='but psw'>
              <LockIcon id='LI' />
              <input className='pa1' type='password' value={password} onChange={(e) => setPassword(e.target.value)} placeholder='Enter Password'></input>
            </div>
            <br />
            <div className='but log'>
              <button className='login20' id='logi2' type='submit'  onClick={() => navigate("/Aprice")}>Login</button>
            </div>
          </form>
        </div>
      </div>
    </div>
  )
}

export default Admin