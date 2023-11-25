import React from 'react'
import './Apages.css'
import Anav from '../Anav/Anav'
import AD1 from '../images/AD1.webp'

function Apages() {
  return (
    <div className='adback'>
      <Anav />
      <div className='adback'>
      <img src={AD1}></img>
        <div className='A1form'>
          <div className='Abox'>
            <form className='Aform'>
            <h1>No. Of Rooms</h1>
              <h4 id="h4">Non-AC </h4>
              <div className='Ainput'>
                <span>Single:</span>
                <input className='Ainput' inputMode='numeric'></input>
                <span>Double:</span>
                <input className='Ainput' inputMode='numeric'></input>
                <span>Quad:</span>
                <input className='Ainput' inputMode='numeric'></input>
                <br></br>
                <input id='Ais' type='submit' value="ADD"></input>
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
                <input id='Ais' type='submit' value="ADD"></input>
              </div>
              <h4 id="h4">AC </h4>
              <div className='Ainput'>
                <span>Single:</span>
                <input className='Ainput' inputMode='numeric'></input>
                <span>Double:</span>
                <input className='Ainput' inputMode='numeric'></input>
                <span>Quad:</span>
                <input className='Ainput' inputMode='numeric'></input>
                <br></br>
                <input id='Ais' type='submit' value="ADD"></input>
              </div>
              <h4 id="h4">Suite </h4>
              <div className='Ainput'>
                <span>Single:</span>
                <input className='Ainput' inputMode='numeric'></input>
                <span>Double:</span>
                <input className='Ainput' inputMode='numeric'></input>
                <span>Quad:</span>
                <input className='Ainput' inputMode='numeric'></input>
                <br></br>
                <input id='Ais' type='submit' value="ADD"></input>
              </div>
            </form>
          </div>
        </div>
      </div>
    </div>
  )
}

export default Apages