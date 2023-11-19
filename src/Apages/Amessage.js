import React from 'react'
import Anav from '../Anav/Anav'
import { Avatar } from '@mui/material'
import './Amessages.css'

function Amessage() {
    return (
        <div>
            <Anav />
            <div className='Aform1' >
              <div className='msgheader'>
                <Avatar className='img1'/>
            <div className='active'>
                <h4>John Wick</h4>
                <h5>adfghchjh@gmail.com</h5>
                <h6>asddfgghjkllooiutresx</h6>
                </div>   
                <hr id='Ahr'></hr>
              </div>
              <div className='msgheader'>
                <Avatar className='img1'/>
            <div className='active'>
                <h4>John Wick</h4>
                <h5>adfghchjh@gmail.com</h5>
                <h6>asddfgghjkllooiutresx</h6>
                </div>   
                <hr id='Ahr'></hr>
              </div>
              <div className='msgheader'>
                <Avatar className='img1'/>
            <div className='active'>
                <h4>John Wick</h4>
                <h5>adfghchjh@gmail.com</h5>
                <h6>asddfgghjkllooiutresx</h6>
                </div>   
                <hr id='Ahr'></hr>
              </div>
            </div>
        </div>
    )
}

export default Amessage