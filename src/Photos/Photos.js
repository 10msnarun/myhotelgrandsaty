import React from 'react'
import './Photos.css'
import P from '../images/P.jpg'
import Q from '../images/Q.jpg'
import P1 from '../images/P1.jpg'
import H1 from '../images/H1.jpg'
import H3 from '../images/H3.jpg'
import H4 from '../images/H4.jpg'
import H5 from '../images/H5.jpg'
import H6 from '../images/H6.jpg'
import H7 from '../images/H7.jpg'
import H8 from '../images/H8.jpg'
import H9 from '../images/H9.jpg'
import B1 from '../images/B1.jpg'
import BE2 from '../images/BE2.jpg'
import BE3 from '../images/BE3.jpg'
import BE4 from '../images/BE4.jpg'
import BE8 from '../images/BE8.jpg'
import BE6 from '../images/BE6.jpg'
import BE7 from '../images/BE7.jpg'
import BE10 from '../images/BE10.jpg'
import BE9 from '../images/BE9.jpg'
import RP1 from '../images/RP1.webp'
import RP2 from '../images/RP2.jpg'
import RP3 from '../images/RP3.jpg'
import RP4 from '../images/RP4.jpg'
import RP5 from '../images/RP5.jpg'
import RP6 from '../images/RP6.jpg'
import L15 from '../images/L15.jpeg'
import P5 from '../images/P5.jpg'
import Navbar from '../Navbar/Navbar'
import Loader from '../Loader/Loader';
import { useEffect, useState } from 'react';



function Photos() {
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
    <>
      {loading ? (
        <Loader />
      ) : (
        <div className='gw'>
          <div>
          <Navbar />
            <h1 id='Phead'>ROYAL PALACE AND CLOSE TO HISTORY</h1>
          </div>
          <div className='grid-wrapper'>
            <div className='wide'>
              <img src={L15} loading='lazy' />
            </div>
            <div>
              <img src={P} loading='lazy' />
            </div>
            <div>
              <img src={RP1} loading='lazy'/>
            </div>
            <div className='tall'>
              <img src={RP3} loading='lazy'/>
            </div>
            <div className='wide'>
              <img src={RP2} loading='lazy'/>
            </div>
            <div className='big'>
              <img src={RP4} loading='lazy' />
            </div>
            <div>
              <img src={RP5} loading='lazy'/>
            </div>
            <div>
              <img src={RP6} loading='lazy'/>
            </div>
            <div>
              <img src={Q} loading='lazy'/>
            </div>
          </div>
          <div>
            <h1 id='Phead'>TREKKING AND BEAUTY AT THE PEAK</h1>
          </div>
          <div className='grid-wrapper'>
            <div className='wide'>
              <img src={P1} loading='lazy'/>
            </div>
            <div>
              <img src={H1} loading='lazy'/>
            </div>
            <div >
              <img src={H9} loading='lazy'/>
            </div>
            <div className='tall'>
              <img src={H3} loading='lazy'/>
            </div>
            <div className='wide'>
              <img src={H4} />
            </div>
            <div className='big' >
              <img src={H5} loading='lazy'/>
            </div>
            <div >
              <img src={H6} loading='lazy'/>
            </div>
            <div>
              <img src={H7} loading='lazy'/>
            </div>
            <div >
              <img src={H8} loading='lazy'/>
            </div>
          </div>
          <div>
            <h1 id='Phead'>BEACH AND SONG OF THE SEAS</h1>
          </div>
          <div className='grid-wrapper'>
            <div className='wide'>
              <img src={B1} loading='lazy'/>
            </div>
            <div>
              <img src={BE2} loading='lazy'/>
            </div>
            <div>
              <img src={BE3} />
            </div>
            <div className='tall'>
              <img src={BE4} loading='lazy'/>
            </div>
            <div className='wide'>
              <img src={BE8}loading='lazy' />
            </div>
            <div className='big'>
              <img src={BE6} loading='lazy'/>
            </div>
            <div>
              <img src={BE7} loading='lazy' />
            </div>
            <div>
              <img src={BE10} loading='lazy'/>
            </div>
            <div>
              <img src={BE9} loading='lazy'/>
            </div>
          </div>
        </div>
      )}
    </>
  )
}

export default Photos