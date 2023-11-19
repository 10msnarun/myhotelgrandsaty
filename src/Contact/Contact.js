import React from 'react'
import Navbar from '../Navbar/Navbar'
import './Contact.css'
import CallIcon from '@mui/icons-material/Call';
import LocationOnIcon from '@mui/icons-material/LocationOn';
import EmailIcon from '@mui/icons-material/Email';
import C2 from "../images/C2.jpg"
function Contact() {
  return (
    <div>
      <Navbar />
      <div className='Ba1'>
        <h1 className='Z1' id='z1'>CONTACT US</h1>
        <p id='p4'>For Weddings,bookings and enquiries, please call us or write to us</p>
        <div className='iall'>
          <div className='i1'>
            <p>Name</p>
            <input className='name1' placeholder='Enter Name'></input>
            <br></br>
            <p>Email</p>
            <input className='name2' placeholder='Enter Email'></input>
            <br></br>
            <p>Contact</p>
            <input className='name4' type='number' placeholder='Enter Phone Number'></input>
            <br></br>
            <p>Message</p>
            <input className='name3' id='n3' placeholder='Type your Message  '></input>
            <br></br>
          </div>
          <button id='a2'>Send</button>
        </div>
        <div className='line2'></div>
        <div className='ci'>
          <div className='cc'>
            <CallIcon sx={{ fontSize: 50 }} />
            <p>+91 9324805889,<br></br>
              (+001)-7668930452
            </p>
          </div>
          <div className='cl'>
            <EmailIcon sx={{ fontSize: 50 }} />
            <p>hhakgvsvksgk@gmail.com</p>
          </div>
          <div className='ce'>
            <LocationOnIcon sx={{ fontSize: 50 }} />
            <p>
              Ames,Iwoa,<br></br>opp Iowa State University
            </p>
          </div>
        </div>
      </div>
    </div>
  )
}

export default Contact