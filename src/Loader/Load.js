import React from 'react'
import { SpinnerRoundOutlined } from 'spinners-react';

const Load=() => {
  return (
    <div>
        <SpinnerRoundOutlined size={50} thickness={100} speed={100} color="#36ad47" secondaryColor="rgba(0, 0, 0, 0.44)" />
    </div>
  )
}

export default Load