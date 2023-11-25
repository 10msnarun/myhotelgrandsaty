import React from 'react'
import './Apages.css'
import Anav from '../Anav/Anav'
import AD1 from '../images/AD1.webp'

function Aprice() {
  return (
    <div className='adback'>
      <Anav />
      <img src={AD1}></img>
      <div>
        <div className='A1form'>
          <div className='Abox'>
            <form className='Aform'>
              <h1>Price for Rooms</h1>
              <h4 id="h4">Non-AC </h4>
              <div className='Ainput'>
                <span>Single:</span>
                <input className='Ainput' inputMode='numeric'></input>
                <span>Double:</span>
                <input className='Ainput' inputMode='numeric'></input>
                <span>Quad:</span>
                <input className='Ainput' inputMode='numeric'></input>
                <br></br>
                <input id='Ais' type='submit' value="Change"></input>
              </div>
              <h4 id="h4">Deluxe </h4>
              <div className='Ainput'>
                <span>Single:</span>
                <input className='Ainput' inputMode='numeric'></input>
                <span>Double:</span>
                <input className='Ainput' inputMode='numeric'></input>
                <span>Quad:</span>
                <input className='Ainput' inputMode='numeric'></input>
                <br></br>
                <input id='Ais' type='submit' value="Change"></input>
              </div>
              <h4 id="h4">AC</h4>
              <div className='Ainput'>
                <span>Single:</span>
                <input className='Ainput' inputMode='numeric'></input>
                <span>Double:</span>
                <input className='Ainput' inputMode='numeric'></input>
                <span>Quad:</span>
                <input className='Ainput' inputMode='numeric'></input>
                <br></br>
                <input id='Ais' type='submit' value="Change"></input>
              </div>
              <h4 id="h4">Suite</h4>
              <div className='Ainput'>
                <span>Single:</span>
                <input className='Ainput' inputMode='numeric'></input>
                <span>Double:</span>
                <input className='Ainput' inputMode='numeric'></input>
                <span>Quad:</span>
                <input className='Ainput' inputMode='numeric'></input>
                <br></br>
                <input id='Ais' type='submit' value="Change"></input>
              </div>
            </form>
          </div>
        </div>
      </div>
    </div>
  )
}

export default Aprice