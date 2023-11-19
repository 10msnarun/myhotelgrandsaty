import React from 'react'
import './AC.css'
import Navbar from '../Navbar/Navbar'
import { useState } from 'react';
const AC = () => {
  const [selectedDay, setSelectedDay] = useState(" ");
  const [selectedRoomNum, setSelectedRoomNum] = useState(" ");
  const [selectedBedType, setSelectedBedType] = useState("c1");
  const bedPrices = {
    SB: 1000,
    DB: 1500,
    QB: 2000,
    c1: 0,
  };
  const handleDayChange = (event) => {
    setSelectedDay(event.target.value);
  };
  const handleRoomNumChange = (event) => {
    setSelectedRoomNum(event.target.value);
  };
  const handleBedTypeChange = (event) => {
    setSelectedBedType(event.target.value);
  };
  const calculatetotalprices = () => {
    const priceperroom = bedPrices[selectedBedType] || 0;
    const totalroom = parseInt(selectedRoomNum) || 0;
    return (priceperroom * totalroom);
  }
  const calculatetotaldayprices = () => {
    const priceperday = bedPrices[selectedBedType] || 0;
    const totaldays = parseInt(selectedDay) || 0;
    return (priceperday * totaldays);
  }
  const totalPrice = calculatetotalprices() + bedPrices[selectedBedType] + calculatetotaldayprices();


  return (
    <div>
      <Navbar />
      <form class="form" id='f1' >
        <p class="title">Book Rooms For AC</p>
        <label>
          <h3>NO. of Days</h3>
          <input id='fiin' class="input" inputMode='numeric' placeholder="Enter days" required="" value={selectedDay} onChange={handleDayChange} />
        </label>
        <label>
          <h3>NO. of Rooms</h3>
          <input class="input" type="number" placeholder="Enter....." required="" value={selectedRoomNum} onChange={handleRoomNumChange} />
        </label>
        <label>
          <h3 >Room Type</h3>
          <select className='sel' value={selectedBedType} onChange={handleBedTypeChange}>
            <option value="c1" >Choose One</option>
            <option value="SB">Single Room</option>
            <option value="DB">Double Room</option>
            <option value="QB">Quad Room</option>
          </select>
        </label>
        <div className='flex'>
          <label>
            <h2 id='a'>Total Price: ${totalPrice}</h2>
          </label>
        </div>
          <button class="submit" type='submit'>Submit</button>
      </form>
    </div>
  )
}


export default AC;
