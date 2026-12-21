import React, { useEffect, useState } from 'react'
import { FaTrashAlt } from 'react-icons/fa'
import { IoIosArrowBack } from 'react-icons/io'
import { Link } from 'react-router-dom'
import { getAlldownloadAPI } from '../services/apiService'
import Box from '@mui/material/Box';
import Typography from '@mui/material/Typography';
import Modal from '@mui/material/Modal';
import {
  Chart as ChartJS,
  ArcElement,
  Tooltip,
  Legend
} from 'chart.js'
import { Pie } from 'react-chartjs-2'

ChartJS.register(ArcElement, Tooltip, Legend)

const style = {
  position: 'absolute',
  top: '50%',
  left: '50%',
  transform: 'translate(-50%, -50%)',
  width: 600,
  maxHeight:'80vh',
  overflowY:'auto',
  bgcolor: 'background.paper',
  border: '2px solid #000',
  boxShadow: 24,
  p: 4,
};

function Downloads() {

  const [open, setOpen] = React.useState(false);
  const handleOpen = () => setOpen(true);
  const handleClose = () => setOpen(false);
  const [downloadList,setDownloadList] = useState([])
  // console.log(downloadList);
  const [label,setLabel] = useState([])
  const [value,setValue] = useState([])
  const colorPalette =['#848a7c','#5d3821','#bfc7bd','#e2cbb4','#4fb5ce','#658087']
  const backgroundColor = label.map((value,index)=>colorPalette[index%colorPalette.length])
console.log(value);


  const data ={
    labels:label,
    datasets:[{
      data:value,
      backgroundColor
    }]
  }

  useEffect(()=>{
    getAllDownloads()
  },[])

  const getAllDownloads =async ()=>{
    const result = await getAlldownloadAPI()
    setDownloadList(result.data)
    console.log(result.data);
    
    const output ={}  //{forntend:2,dataAnalyst: 5}
    result.data.forEach(item=>{
      const currentJob = item.jobRole
      const currentCount = 1
      if( currentJob in output){
        output[currentJob]  += 1
      }else{
        output[currentJob] = 1
      }
    })
    const allJobs = Object.keys(output)
    const allCount = Object.values(output)
    setLabel(allJobs)
    setValue(allCount)
  }
  

  return (
    <div className='container my-5'>
      <div className='d-flex justify-content-between align-items-center'>
        <h2>All Downloaded Resume Details</h2>
        <button onClick={handleOpen} style={{backgroundColor:'#b47f59'}} className='text-light btn'>View in Chart</button>
      </div>
      {
        downloadList?.length>0 && 
        <p className='my-3 fw-bolder'>Total Download Resumes From Our Site is : <span className='text-danger fs-4'>{downloadList.length}</span></p>
      }

      <div className="row my-5">
        {/* duplicate resume */}
        {
          downloadList?.length>0 ?
          downloadList?.map(resume=>(
            <div key={resume?.id} className="col-lg-4 mb-3">
              <div style={{height:'300px'}} className='shadow p-3 rounded'>
                <div className="d-flex justify-content-between align-items-center">
                  <h6>Review at: {resume?.timeStamp}</h6>
                </div>
                <div className='mt-3 text-center'>
                  <Link to={`/resumes/${resume?.resumeId}`}><img className='w-100' height={'210px'} src={resume?.resumeImg} alt="CV" /></Link>
                </div>
              </div>
            </div>
          ))
          :
          <div className="text-center">User Not Downloaded any resume yet!!!</div>
        }
      </div>

      {/* modal */}
       <Modal
        open={open}
        onClose={handleClose}
        aria-labelledby="modal-modal-title"
        aria-describedby="modal-modal-description"
        >
          <Box sx={style}>
            <Typography id="modal-modal-title" variant="h6" component="h2" sx={{backgroundColor:'#b47f59',width:'100%',padding:'10px',color:'white'}}>
              CV Download Count by Job Role
            </Typography>
            <Box id="modal-modal-description" sx={{ mt: 2 }}>
              <div className='text-center'><Pie data={data}/></div>
              <p style={{textAlign:'justify'}}>This Chart provides an overview of the CV Downloaded associated with different job roles on the website. It helps visualize the demand and engagement for CV's across various career categories, making it easier to identify the job roles attract and highest number of downloads. By Comparing download counts across roles, the chart can provide usefull insights into user preferences and the popularity of different career opportunities on the platform.</p>
            </Box>
          </Box>
        </Modal>



    </div>
  )
}

export default Downloads