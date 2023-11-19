import * as React from "react";
import Box from "@mui/material/Box";
import TextField from "@mui/material/TextField";
import PersonIcon from "@mui/icons-material/Person";
import { InputAdornment, tableBodyClasses } from "@mui/material";
import LockIcon from "@mui/icons-material/Lock";
import L from '../images/L.jpg';
import EmailIcon from '@mui/icons-material/Email';
import "./Signup.css";
import { useNavigate } from 'react-router-dom';


export default function Signup() {
    const navigate = useNavigate();

  return (
    <div
      className="body"
      style={{ 
        // backgroundImage: `url(${require(L)})`,
        justifyContent: "center",
        alignItems: "center",
        display: "flex",
        minHeight: "100vh",
      }}
    >
      <img style={{ paddingRight: 10 }}  />
      <div className="line"></div>
      <div
        style={{
          paddingLeft: 0,
        }}
      >
        <Box
          className="box"
          id="b1"
          whiteSpace={5}
          sx={{
            width: 380,
            height: 620,
            flexDirection: "column",
            display: "flex",
            justifyContent: "center",
            alignItems:"center",
          }}
        >
          <h2
            style={{
              display: "flex",
              justifyContent: "center",
              color: "white",
              fontSize: 55,
              marginTop: 20,
            }}
          >
            Sign Up{" "}
          </h2>
          <TextField
            className="up"
            fullWidth
            placeholder="Email"
            InputProps={{
              startAdornment: (
                <InputAdornment position="start">
                  <EmailIcon/>
                </InputAdornment>
              ),
            }}
            underlineShow={false}
            inputStyle={{ color: "white" }}
            style={{
              backgroundColor: "whitesmoke",
              borderRadius: 25,
              margin: 5,
              marginLeft: 0,
              marginBottom: 10,
              marginTop: 10,
            }}
            sx={{
              "& fieldset": { border: "none" },
              width:300,
            }}
          >
            <PersonIcon />
          </TextField>
          <TextField
            className="up"
            fullWidth
            placeholder="Full Name"
            InputProps={{
              startAdornment: (
                <InputAdornment position="start">
                  <PersonIcon />
                </InputAdornment>
              ),
            }}
            underlineShow={false}
            inputStyle={{ color: "white" }}
            style={{
              backgroundColor: "whitesmoke",
              borderRadius: 25,
              margin: 5,
              marginLeft: 0,
              marginBottom: 10,
              marginTop: 10,
            }}
            sx={{
              "& fieldset": { border: "none" },
              width:300,
            }}
          >
            <PersonIcon />
          </TextField>

          <TextField
            className="up"
            fullWidth
            placeholder="Username"
            InputProps={{
              startAdornment: (
                <InputAdornment position="start">
                  <PersonIcon />
                </InputAdornment>
              ),
            }}
            underlineShow={false}
            inputStyle={{ color: "white" }}
            style={{
              backgroundColor: "whitesmoke",
              borderRadius: 25,
              margin: 5,
              marginLeft: 0,
              marginBottom: 10,
              marginTop: 10,
            }}
            sx={{
              "& fieldset": { border: "none" },
              width:300,
            }}
          >
            <PersonIcon />
          </TextField>

          <TextField
          className="up"
            fullWidth
            type="password"
            placeholder="Password"
            InputProps={{
              startAdornment: (
                <InputAdornment position="start">
                  <LockIcon />
                </InputAdornment>
              ),
            }}
            underlineShow={false}
            inputStyle={{ color: "white" }}
            style={{
              backgroundColor: "whitesmoke",
              borderRadius: 25,
              margin: 5,
              marginLeft: 0,
              marginBottom: 10,
              marginTop: 10,
            }}
            sx={{
              "& fieldset": { border: "none" },
              width:300,
            }}
            >
            <PersonIcon />
          </TextField>
          <div className="buttonStyle">
            <button
              className="button"
              sx={{
                borderRadius: 25,
                fontSize: 20,
                height: 60,
                width: 180,
                color: "white",
                letterSpacing: 1,
              }}
              variant="contained"
            >
              Sign Up 
            </button>
          </div>
          <label className="new">
            Already have account?
            <label onClick={()=>navigate("/Login")} className="new2">
              Login
            </label>
          </label>
        </Box>
      </div>
    </div>
  );
}