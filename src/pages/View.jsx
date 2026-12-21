import React, { useEffect, useRef, useState } from 'react'
import Preview from '../components/Preview'
import { FaBackward, FaFileDownload, FaHistory } from 'react-icons/fa'
import Edit from '../components/Edit'
import { MdTextSnippet } from 'react-icons/md'
import { Link, useParams } from 'react-router-dom'
import { downloadResumeAPI, viewResumeAPI } from '../services/apiService'
import { jsPDF } from "jspdf";
import html2canvas from 'html2canvas';

function View() {


  const previewRef = useRef()
  const {id} = useParams()
  // console.log(id);

  const [resumeDetails,setResumeDetails] = useState()
  console.log(resumeDetails);
  

  useEffect(()=>{
    getResumeDetails()
  },[])

  const getResumeDetails =async()=>{
    const response = await viewResumeAPI(id)
    // console.log(response);
    if(response.status==200){
      setResumeDetails(response.data)
    }
    
  }

  const downloadCV = async()=>{
    // generate resumeImg from cluodinary -api call
    const previewTag = previewRef.current
    const canvas = await html2canvas(previewTag)
    canvas.toBlob(async (imageFile)=>{
      // create formData to send file via API
      const formData = new FormData()
      formData.append("file",imageFile)
      formData.append("upload_preset","resumes")
      // generate resumeImg from cloudinary -api call
      const result = await fetch("https://api.cloudinary.com/v1_1/ib8ob2co/image/upload",{
        method:"POST",
        body:formData
      })
      const serverData = await result.json()
      // console.log(serverData);
      const url = serverData.secure_url
      console.log(url);
      generetaePDF(url)
      
    })
  }

  const generetaePDF = async(resumeImg)=>{
    const pdf = new jsPDF()
    const imageWidth = pdf.internal.pageSize.getWidth()
    const imageHeight = pdf.internal.pageSize.getHeight()
    pdf.addImage(resumeImg,"PNG",0,0,imageWidth,imageHeight)
    // api calll
    const today = new Date()
    const timeStamp = `${today.toLocaleDateString()},${today.toLocaleTimeString()}`
    console.log(timeStamp);
    const result = await downloadResumeAPI({timeStamp,resumeImg,resumeId:resumeDetails.id,jobRole:resumeDetails.job})
    if(result.status==201){
      // todownload cv as pdf when api call sucess
      pdf.save(`${resumeDetails.fullName}-cv.pdf`)
    }
    
  }
  

  return (
    <div className='container my-5'>
      <div className="row">
        <div className="col-lg-2"></div>
        <div className="col-lg-8">
            <div className='d-flex justify-content-center align-items-center'>
              {/* navigation icons */}
                {/* download */}
                <button onClick={downloadCV} style={{color:'#85583d'}} className='btn me-2'><FaFileDownload className='fs-3' />Download CV</button>
                {/* edit */}
                <Edit resumeDetails={resumeDetails} setResumeDetails={setResumeDetails}/>
                
                {/* back */}
                <Link to={'/resume-details'} style={{color:'#85583d'}} className='btn mx-2'><FaBackward className='fs-3' />Back</Link>
            </div>              
            {/* preview of resume */}
            <div ref={previewRef}  className="p-5">
              <Preview resumeDetails={resumeDetails}/>
            </div>         
        </div>
        <div className="col-lg-2"></div>
      </div>
    </div>
  )
}

export default View