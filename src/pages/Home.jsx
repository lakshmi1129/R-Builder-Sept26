import React from 'react'
import { Link } from 'react-router-dom'


function Home() {
  return (
    <>
    {/* landing */}
    <div style={{height:'100vh',backgroundImage:'url("/landing.png")', backgroundSize:'cover', backgroundAttachment:'fixed'}} className='d-flex justify-content-center align-items-center'>
      <div style={{backgroundColor:'#100e0e45'}} className='w-50 p-5 rounded text-light  text-center'>
        <h2>Designed to get hired. Your skills, your story, your next job — all in one.</h2>
        <Link to={'/resume'} style={{backgroundColor:'#a07f68'}} className='btn text-light mt-3'>Make Your Resume  with AI</Link>
      </div>
    </div>
    {/* about */}
    <div className='container my-5'>
      <h1 className='text-center mb-5'>What's AI RBuilder</h1>
      <div className="row">
        <div className="col-lg-1"></div>
        <div className="col-lg-5">
          <h6>Resume</h6>
          <p>An AI Resume Builder is a smart web application that uses Artificial Intelligence to help users create professional and ATS-friendly resumes effortlessly.</p>

          <h6>Cover Letters</h6>
          <p>Easily write professional cover letters.</p>

          <h6>Jobs</h6>
          <p>Automatically receive new and relevant job postings.</p>

          <h6>Applications</h6>
          <p>Effortlessly manage and track your job applications in an organized manner.</p>
        </div>
        <div className="col-lg-1"></div>
        <div className="col-lg-5">
          <img width={'100%'} height={'400px'} src="/about.png" alt="resume" />
        </div>
      </div>
    </div>
    {/* banner */}
    <div style={{height:'80vh',backgroundImage:'url("/banner.png")',backgroundSize:'cover',backgroundPosition:'center',backgroundAttachment:'fixed'}}></div>
    {/* testimony */}
    <div className='container my-5'>
      <h1 className='text-center mb-5'>Testimony</h1>
      <div className="row align-items-center">
        <div className="col-lg-1"></div>
        <div className="col-lg-5">
          <h5>Trusted by professionals worldwide.</h5>
          <p style={{textAlign:'justify'}}>At LiveCareer, we don't just help you create résumés — we help you land the job. Whether you're a seasoned professional or just starting out, our tools are designed to get results.</p>
          <p style={{textAlign:'justify'}}>In fact, users who used LiveCareer reported getting hired an average of 48 days faster.</p>
          <p style={{textAlign:'justify'}}>Join thousands of job-seekers who’ve fast-tracked their careers with a résumé that truly stands out.</p>
        </div>
        <div className="col-lg-1"></div>
        <div className="col-lg-5">
          <div className="row">
            <div className="col-md-3">
              <img className='img-fluid p-3' src="https://img.freepik.com/premium-photo/girl-happy-portrait-user-profile-by-ai_1119669-10.jpg" alt="" />
            </div>
            <div className="col-md-3 ">
              <img className='img-fluid p-3' src="https://img.freepik.com/premium-photo/girl-happy-portrait-user-profile-by-ai_1119669-10.jpg" alt="" />
            </div>
            <div className="col-md-3">
              <img className='img-fluid p-3' src="https://img.freepik.com/premium-photo/girl-happy-portrait-user-profile-by-ai_1119669-10.jpg" alt="" />
            </div>
            <div className="col-md-3">
              <img className='img-fluid p-3' src="https://img.freepik.com/premium-photo/girl-happy-portrait-user-profile-by-ai_1119669-10.jpg" alt="" />
            </div>
            <div className="col-md-3">
              <img className='img-fluid p-3' src="https://img.freepik.com/premium-photo/girl-happy-portrait-user-profile-by-ai_1119669-10.jpg" alt="" />
            </div>
            <div className="col-md-3">
              <img className='img-fluid p-3' src="https://img.freepik.com/premium-photo/girl-happy-portrait-user-profile-by-ai_1119669-10.jpg" alt="" />
            </div>
            <div className="col-md-3">
              <img className='img-fluid p-3' src="https://img.freepik.com/premium-photo/girl-happy-portrait-user-profile-by-ai_1119669-10.jpg" alt="" />
            </div>
            <div className="col-md-3">
              <img className='img-fluid p-3' src="https://img.freepik.com/premium-photo/girl-happy-portrait-user-profile-by-ai_1119669-10.jpg" alt="" />
            </div>
            <div className="col-md-3">
              <img className='img-fluid p-3' src="https://img.freepik.com/premium-photo/girl-happy-portrait-user-profile-by-ai_1119669-10.jpg" alt="" />
            </div>
            <div className="col-md-3">
              <img className='img-fluid p-3' src="https://img.freepik.com/premium-photo/girl-happy-portrait-user-profile-by-ai_1119669-10.jpg" alt="" />
            </div>
            <div className="col-md-3">
              <img className='img-fluid p-3' src="https://img.freepik.com/premium-photo/girl-happy-portrait-user-profile-by-ai_1119669-10.jpg" alt="" />
            </div>
            <div className="col-md-3">
              <img className='img-fluid p-3' src="https://img.freepik.com/premium-photo/girl-happy-portrait-user-profile-by-ai_1119669-10.jpg" alt="" />
            </div>
          </div>
        </div>
      </div>
    </div>
    </>
  )
}

export default Home