import React from 'react'
import "../Navbar/Navbar"
import { useNavigate } from 'react-router-dom';
import { Avatar } from '@mui/material';
import AV from '../images/AV.jpg';
import './Anav.css'
function Navbar() {
    const navigate = useNavigate();
    return (
        <div className='back'>
            <nav className='navbar'>
                <div className='navdiv'>
                    <div className='logo'> <Avatar id='logo1' img src={AV}></Avatar></div>
                    <ul>
                        <li classname='l1'><a href='#' onClick={() => navigate("/Aprice")}>PRICE</a></li>
                        <li classname='l1'><a href='#' onClick={() => navigate("/Aroom")}>ROOM</a></li>
                        <li classname='l1'><a href='#' onClick={() => navigate("/Amessage")}>MESSAGE</a></li>
                    </ul>
                    <div>
                        <button onClick={() => navigate("/Admin")}>Login</button>
                    </div>
                </div>
            </nav>
        </div>
    )
}

export default Navbar