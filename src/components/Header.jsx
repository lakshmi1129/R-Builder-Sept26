import React from 'react'
import AppBar from '@mui/material/AppBar';
import Box from '@mui/material/Box';
import Toolbar from '@mui/material/Toolbar';
import Typography from '@mui/material/Typography';
import Button from '@mui/material/Button';
import IconButton from '@mui/material/IconButton';
import Tooltip from '@mui/material/Tooltip';
import { Link } from 'react-router-dom';
import { MdTextSnippet } from 'react-icons/md';
import { FaHistory } from 'react-icons/fa';

function Header() {
  const aboutUsContent = "An AI Resume Builder is a smart web application that uses Artificial Intelligence to help users create professional and ATS-friendly resumes effortlessly. Users can enter their personal details, educational qualifications, skills, and work experience, while AI generates professional summaries, improves descriptions, and suggests relevant skills. It also provides customizable resume templates and allows users to preview, edit, and download their resumes in PDF format, making the job application process easier and more efficient."


  return (
     <Box sx={{ flexGrow: 1 }}>
      <AppBar position="static" sx={{backgroundColor:"#1f1612"}}>
        <Toolbar>
          <IconButton
            size="large"
            edge="start"
            color="inherit"
            aria-label="menu"
            sx={{ mr: 2 }}
          >
            {/* app icon */}
          <img width={'40px'} src="https://www.freeiconspng.com/uploads/resume-icon-png-2.png" alt="Icon" />
          </IconButton>
          <Typography variant="h5" component="div" sx={{ flexGrow: 1,fontFamily:"Solway",fontWeight:600 }}>
            <Link to={'/'} className='text-light text-decoration-none'>AI RBuilder</Link>
          </Typography>
          {/* all resumes */}
          <Link to={'/all-resumes'} style={{color:'#dfdedd'}} className='btn mx-2'><MdTextSnippet className='fs-3' />AllResumes</Link>
          {/* download History */}
          <Link to={'/downloads'} style={{color:'#eae7e5'}} className='btn '><FaHistory className='fs-3' />Download History</Link>
          <Tooltip title={aboutUsContent}><Button color="inherit" className='fs-6' sx={{fontFamily:'Solway'}}>ABOUT US</Button> </Tooltip>
        </Toolbar>
      </AppBar>
    </Box>
  )
}

export default Header