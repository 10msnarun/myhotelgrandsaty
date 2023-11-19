import React from 'react'
import './Wedding.css'
import wed from '../images/wed.mp4'
import Navbar from '../Navbar/Navbar'

function Wedding() {
    return (
        <div>
            <Navbar className='n1' />
            <video src={wed} autoPlay loop muted className='vid' />
            <div className='w1'>
                <h1 id='pb'>CELEBRATE YOUR ROYAL WEDDING</h1>
                <hr />
                <p id='pa'>
                    Luxury & Royal weddings at Chomu Palace set a new standard for once-in-a-lifetime occasions. From bridal showers, cultural etiquettes to grand gala dinners to afternoon tea to martini nights for bachelor parties and other ideas you may have only dreamed of, our professionals combine the finest elements with the most beautiful wedding venues to ensure an unforgettable experience.
                </p>
                <button id='bwed'>Book Now</button>
            </div>

        </div>
    )
}

export default Wedding