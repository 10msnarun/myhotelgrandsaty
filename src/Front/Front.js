import React from 'react'
import './Front.css'
import b from "../images/b.mp4";
import { useNavigate } from 'react-router-dom';
import AdminPanelSettingsOutlinedIcon from '@mui/icons-material/AdminPanelSettingsOutlined';
import PersonOutlineOutlinedIcon from '@mui/icons-material/PersonOutlineOutlined';
function Front() {
    const navigate = useNavigate();

    return (
        <div className='head'>
        <video src={b} autoPlay loop muted className='vid' />        
        <div className='buttons'>
            <div className='btn'>
                <div className='bton btn1' type='button' onClick={()=> navigate("/Admin")}><AdminPanelSettingsOutlinedIcon className='ic' sx={{ fontSize: 175 }}/>ADMIN</div>
            </div>
            <div className='btn'>
                <div className='bton btn2' type='button' onClick={()=>navigate("/Login")}><PersonOutlineOutlinedIcon className='ic' sx={{ fontSize: 175 }}/>USER</div>
            </div>
            </div>
        </div>
    )
}

export default Front