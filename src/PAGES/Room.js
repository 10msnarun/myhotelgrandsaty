import React from 'react'
import './Room.css'
import { useNavigate } from 'react-router-dom';
import Navbar from '../Navbar/Navbar'
import L10 from "../images/L10.jpg";
import L11 from "../images/L11.jpg";
import L12 from "../images/L12.jpg";
import L13 from "../images/L13.jpeg";
import L14 from "../images/L14.jpg";
import r from "../images/r.jpg";

function Room() {
  const navigate = useNavigate();
  return (
    <div >
      <Navbar />
      <div>
        <div className='back2'>
          <img src={L11} className='p1' />
          <h1 id='p0'>TAKING COMFORT TO WHOLE NEW LEVEL</h1>
          <hr id='hr'></hr>
          <h1 id='H1'>ROOMS AT ITS FINEST</h1>
          <h1 id='h21'>OUR ROOMS:</h1>
        </div>
        <div className='all'>
          <div className='card'>
            <img className='p2' src={r} onClick={() => navigate("/Nonac")}></img>
            <div className='intro1'>
              <h1 id='h21'>NON-AC ROOMS</h1>
            </div>
          </div>
          <div className='card'>
            <img className='p2' src={L12} onClick={() => navigate("/Deluxe")}></img>
            <div className='intro1'>
              <h1 id='h21'>DELUXE ROOMS</h1>
            </div>
          </div>
          <div className='card'>
            <img className='p2' src={L13} onClick={() => navigate("/Rooms")}></img>
            <div className='intro1'>
              <h1 id='h21'>AC ROOMS</h1>
            </div>
          </div>
          <div className='card'>
            <img className='p2' src={L14} onClick={() => navigate("/Suite")}></img>
            <div className='intro1'>
              <h1 id='h21'>SUITE ROOMS</h1>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

export default Room