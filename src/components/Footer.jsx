import React from 'react'
import { FaFacebookSquare, FaPhoneVolume } from 'react-icons/fa'
import { FaSquareInstagram, FaXTwitter } from 'react-icons/fa6'
import { MdOutlineAttachEmail } from 'react-icons/md'

function Footer() {
  return (
    <div style={{backgroundColor:'#1f1612'}} className='container-fluid text-light p-5'>
      <div className='row'>
        <div className="col-lg-4">
          <h4>AI ResumeBuilder</h4>
          <p style={{textAlign:'justify'}}>An AI Resume Builder is a smart web application that uses Artificial Intelligence to help users create professional and ATS-friendly resumes effortlessly. Users can enter their personal details, educational qualifications, skills, and work experience, while AI generates professional summaries, improves descriptions, and suggests relevant skills. It also provides customizable resume templates and allows users to preview, edit, and download their resumes in PDF format, making the job application process easier and more efficient.</p>
        </div>
        <div className="col-lg-4"></div>
        <div className="col-lg-4">
          <h4>Contact Us</h4>
          <p><MdOutlineAttachEmail /> resumeBuilder@gmail.com</p>
          <p> <FaPhoneVolume />9876567898</p>
          <h5 className='my-3'>Connect With Us</h5>
          <div className='fs-5'>
            <FaSquareInstagram />
            <FaFacebookSquare className='mx-2' />
            <FaXTwitter />
          </div>
        </div>       
      </div>
      <h6 className='text-center my-3'>Designed & built with ❤️ using React</h6>
    </div>
  )
}

export default Footer