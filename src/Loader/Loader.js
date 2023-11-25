import React from 'react'
import './Loader.css';
import { SpinnerRoundOutlined } from 'spinners-react';

const Load=() => {
  return (
    <div className="loader-wrapper">
        <SpinnerRoundOutlined size={120} thickness={110} speed={90} color="#8B4513" secondaryColor="rgba(0, 0, 0, 0.44)" />
    </div>
  )
}

export default Load