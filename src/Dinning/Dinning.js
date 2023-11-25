import React from 'react'
import Navbar from '../Navbar/Navbar'
import D2 from "../images/D2.webp";
import D3 from "../images/D3.webp";
import D4 from "../images/D4.webp";
import D5 from "../images/D5.webp";
import L10 from "../images/L10.jpg";
import Loader from '../Loader/Loader';
import { useEffect, useState } from 'react';
import './Dinning.css'
function Dinning() {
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
        <div>
          <Navbar />
          <div>
            <div className='back2'>
              <img className='p1' src={L10} ></img>
              <h1 id='H1'>Fine Dinning Awaits You</h1>
              <hr id='hr'></hr>
              <h1 id='p1'>
                EXPERIENCE MORE SOPHISTICATED AND FINE DINING WITH OUR HOTEL
              </h1>
            </div>
          </div>
          <div className='back3'>
            <img className='d' id='d2' src={D2} ></img>
            <p><h1>INDIAN FOOD</h1>
              Indian cuisine consists of a variety of regional and traditional cuisines native to India. Given the diversity in soil, climate, culture, ethnic groups, and occupations, these cuisines vary substantially and use locally available spices, herbs, vegetables, and fruits.
              Indian food is also heavily influenced by religion, in particular Hinduism and Islam, cultural choices and traditions.
            </p>
          </div>
          <div className='back3'>
            <p><h1>CHINESE FOOD</h1>
              Chinese cuisine comprise cuisines originating from China. Because of the Chinese diaspora and historical power of the country, Chinese cuisine has profoundly influenced many other cuisines in Asia and beyond, with modifications made to cater to local palates. Chinese food staples such as rice, soy sauce, noodles, tea, chili oil, and tofu, and utensils such as chopsticks and the wok, can now be found worldwide.    </p>
            <img className='d' id='d3' src={D3} ></img>
          </div>
          <div className='back3'>
            <img className='d' id='d4' src={D4} ></img>
            <p><h1>ARABIAN FOOD</h1>
              Arab cuisine (Arabic: المطبخ العربي, romanized: al-maṭbakh al-ʻarabī) is the cuisine of the Arab world, defined as the various regional cuisines of the Arab people, spanning from the Maghreb to the Mashriq.[1] These cuisines are centuries old and reflect the culture of trading in ingredients, spices, herbs, and commodities. The regions have many similarities, but also unique traditions. They have also been influenced by climate, cultivation, and mutual commerce.
            </p>
          </div>
          <div className='back3'>
            <p><h1>MEXICAN FOOD</h1>
              Mexican cuisine consists of the cooking cuisines and traditions of the modern country of Mexico. Its earliest roots lie in Mesoamerican cuisine. Its ingredients and methods begin with the first agricultural communities such as the Olmec and Maya who domesticated maize, created the standard process of nixtamalization, and established their foodways.[2] Successive waves of other Mesoamerican groups brought with them their cooking methods. These included: the Teotihuacanos, Toltec, Huastec, Zapotec, Mixtec, Otomi, Purépecha, Totonac, Mazatec, Mazahua, and Nahua. With the Mexica formation of the multi-ethnic Triple Alliance (Aztec Empire), culinary foodways became infused (Aztec cuisine).    </p>
            <img className='d' id='d5' src={D5} ></img>
          </div>
        </div>
      )}
    </>
  )
}

export default Dinning