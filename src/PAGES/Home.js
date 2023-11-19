import React from 'react'
import Navbar from '../Navbar/Navbar'
import './Home.css'
// import L9 from "../images/L9.crdownload";
import B4 from "../images/B4.jpg";
import L from "../images/L.jpg";
import Q from "../images/Q.jpg";
import L2 from "../images/L2.jpeg";
import L15 from "../images/L15.jpeg";
import BT from "../images/BT.jpg";
import HotelIcon from '@mui/icons-material/Hotel';
import RestaurantIcon from '@mui/icons-material/Restaurant';
import { useNavigate } from 'react-router-dom';
import WifiIcon from '@mui/icons-material/Wifi';
import PoolIcon from '@mui/icons-material/Pool';
import CleaningServicesIcon from '@mui/icons-material/CleaningServices';
import LocalPhoneIcon from '@mui/icons-material/LocalPhone';

function Home() {
  const navigate = useNavigate();
  return (
    <div className='back0'>
      <div>
        <Navbar />
      </div>
      <div className='back1'>
        <img className='back0' src={B4} />
        <h1 className='Hp1'>GRANDSTAY</h1>
        <button id='bs' onClick={() => navigate("/Room")}>BOOK NOW</button>
        <hr id='hr'></hr>
        <h1 id='H3'>GRAND EXPERIENCE OF LUXURY AND CLOSE TO NATURE</h1>
      </div>
      <div className='bback'>
        <img className='Lb' src={L} />
        <p id='p'>
          <h2 id='h2'>GrandStay Ames: Spacious Hotel Suites in Ames, Iowa for Business, Family, & Extended Stay</h2>
          The GrandStay Hote l & Suites welcomes you to Ames, Iowa. Our hotel provides everything you need as a traveler, whether for a family vacation or a business function, our luxuriously equipped lodging offers a range of affordable studio, 1- & 2-bedroom suites ideal for either a short visit or an extended stay. Conveniently located by I-35 & Hwy 30, GrandStay Hotel & Suites Hotel is close to Iowa State University and less than 3 miles from the Ames Municipal Airport.
        </p>
      </div>
      <h1 className='ch1'>EXPLORE</h1>
      <div className='block'>
        <div className='b1'>
          <img className='b2' src={Q} />
          <div className='intro'>
            <h1 className='mtitle'>ROYAL PALACE</h1>
            <p className='subtitle'>
              Wander through the storied halls of a fairy tale palace, where dreams come to life. Retreat into your majestic suite, inspired by elegance.
            </p>
            <button id='exp' onClick={() => navigate("/Photos")}>EXPLORE</button>
          </div>
        </div>
        <div className='b1'>
          <img className='b2' src={L15} />
          <div className='intro'>
            <h1 className='mtitle'>BEACH RETREAT</h1>
            <p className='subtitle'>
              Wake up to the sound of waves lapping lazily at the shore. Uncover serenity and marvel at the wealth of beauty within the glittering blue seas.
            </p>
            <button id='exp' onClick={() => navigate("/Photos")}>EXPLORE</button>
          </div>
        </div>
        <div className='b1'>
          <img className='b2' src={L2} />
          <div className='intro'>
            <h1 className='mtitle'>HILL STATION</h1>
            <p className='subtitle'>
              Gaze at the mist rolling in over the hill-tops from your luxurious villa. Marvel at glorious sunsets that will take your breath away from a private deck.
            </p>
            <button id='exp' onClick={() => navigate("/Photos")}>EXPLORE</button>
          </div>
        </div>
      </div>
      <div className='fac'>
        <h1 className='H'>OUR SERVICES</h1>
        <div className='fac1'>
          <div className='wifi'>
            <WifiIcon id="wi" />
            <br />
            Free Wi-fi
          </div>
          <div className='wifi'>
            <PoolIcon id="wi" />
            <br />
            Swimming Pool
          </div>
          <div className='wifi'>
            <CleaningServicesIcon id="wi" />
            <br />
            Cleaning Service
          </div>
          <div className='wifi'>
            <LocalPhoneIcon id="wi" />
            <br />
            24 hrs Calling service
          </div>
          <div className='wifi'>
            <RestaurantIcon id="wi" />
            <br />
            Clean Kitchen
          </div>
        </div>
      </div>
      <div className='labe'>
        <h1 className='H '>OUR MISSION</h1>
        <p className='pl'>
          The mission of the Hotel Grand is to put hospitality services on the highest level in order to satisfy the demands and expectations of guests. Our aim is to make the Hotel Grand a place for encounters, business success, pleasant meetings and gala ceremonies.
        </p>
      </div>
      <div className='last'>
        <a href='./Home'><img className='bt' src={BT} ></img></a>
        <p>BACK TO TOP</p>
      </div>
    </div>

  )
}

export default Home