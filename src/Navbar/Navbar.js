import React from 'react'
import "./Navbar.css"
import mylogo1 from "../images/mylogo1.png";
import { useNavigate } from 'react-router-dom';


function Navbar() {
    const navigate = useNavigate();
    return (
        <div className='back'>
            <nav className='navbar'>
                <div className='navdiv'>
                <div> <img className='logo2' src={mylogo1}></img></div>
                    <ul>
                        <li classname='l1'><a href='#' onClick={() => navigate("/Home")}>Home</a></li>
                        <li classname='l1'><a href='#' onClick={() => navigate("/Room")}>Rooms</a></li>
                        <li classname='l1'><a href='#' onClick={() => navigate("/Dinning")}>Dining</a></li>
                        <li classname='l1'><a href='#' onClick={() => navigate("/Photos")}>Photos</a></li>
                        <li classname='l1'><a href='#' onClick={() => navigate("/Wedding")}>Wedding</a></li>
                        <li classname='l1'><a href='#' onClick={() => navigate("/Contact")}>Contact Us</a></li>
                    </ul>
                    <div>
                        <button onClick={() => navigate("/Signup")}>SIGN IN</button>
                        {/* <button id="labu" onClick={() => navigate("/Front")}>FRONT</button> */}
                    </div>

                </div>
            </nav>
        </div>
    )
}

export default Navbar