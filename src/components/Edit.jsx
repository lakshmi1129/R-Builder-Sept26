
import * as React from 'react';
import Box from '@mui/material/Box';
import Button from '@mui/material/Button';
import Typography from '@mui/material/Typography';
import Modal from '@mui/material/Modal';
import { RiFileEditFill } from 'react-icons/ri';
import { TextField } from '@mui/material';
import InputLabel from '@mui/material/InputLabel';
import MenuItem from '@mui/material/MenuItem';
import FormControl from '@mui/material/FormControl';
import Select from '@mui/material/Select';
import { FaXmark } from 'react-icons/fa6';
import jobRole from "../assets/jobRole.json"
import jobSkills from "../assets/jobSkills.json"
import summaries from "../assets/summaries.json"
import { toast } from 'react-toastify';
import { updateResumeAPI } from '../services/apiService';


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

function Edit({resumeDetails,setResumeDetails}) {

  const skillRef = React.useRef()

   const [open, setOpen] = React.useState(false);
  const handleOpen = () => setOpen(true);
  const handleClose = () => setOpen(false);
  console.log(resumeDetails?.skills);
  

  const removeSkill =(skill)=>{
    setResumeDetails({...resumeDetails,skills:resumeDetails.skills.filter(item=>item!=skill)})
  }

  const addSkill =(skill)=>{
    if(skill){
      if(resumeDetails?.skills?.map(item=>item.toLowerCase()).includes(skill.toLowerCase())){
        toast.warning("given Skill is already available.. Please add another!!!")
      }else{
        setResumeDetails({...resumeDetails,skills:[...resumeDetails?.skills,skill]})
      }
      skillRef.current.value = ""
    }else{
      toast.info("Input valid Skills!!!!")
    }
  }

  // api call
    const handleUpdateResume = async ()=>{
        const {fullName,location,job,email,contact,linkedin, github,degree,college,year,skills,summary} = resumeDetails
        
        if(fullName && location && job && email && contact && linkedin && github && degree && college && year && skills.length>0  && summary){
          const response = await updateResumeAPI(resumeDetails.id,resumeDetails)
          // console.log(response);
          if(response.status==200){
            toast.success("Resume Updated successfully!!!")           
            setTimeout(()=>{
              handleClose()
            },2500)
          }
        }else{
          toast.warning("Please fill the Form completly!!!")
        }  
    }

  return (
      <div>
      <Button onClick={handleOpen} style={{color:'#85583d'}} className='btn '><RiFileEditFill className='fs-3' />Edit CV</Button>
      <Modal
        open={open}
        onClose={handleClose}
        aria-labelledby="modal-modal-title"
        aria-describedby="modal-modal-description"
      >
        <Box sx={style}>
          <Typography id="modal-modal-title" variant="h5" component="h2" sx={{backgroundColor:'black',width:'100%',padding:'10px',color:'white'}}>
            Edit Resume Details
          </Typography>
          <Box id="modal-modal-description" sx={{ mt: 2 }}>
            {/* personal */}
             <div>
                <h3>Personal Details</h3>
                <div className="row p-3">
                  <TextField value={resumeDetails?.fullName} onChange={e=>setResumeDetails({...resumeDetails,fullName:e.target.value})} id="standard-basic-name" label="FullName" variant="standard" />

                  <TextField value={resumeDetails?.location} onChange={e=>setResumeDetails({...resumeDetails,location:e.target.value})} id="standard-basic-loc" label="Location" variant="standard" />

                  <FormControl  variant="standard">
                    <InputLabel id="demo-simple-select-label">Choose Job Title</InputLabel>
                    <Select value= {resumeDetails?.job}  onChange={e=>setResumeDetails({...resumeDetails,job:e.target.value})} labelId="demo-simple-select-label" id="demo-simple-select" label="Job">
                      {
                        jobRole?.jobRoles.map(job=>(
                          <MenuItem key={job} value={job}>{job}</MenuItem>
                        ))
                      }
                    </Select>
                  </FormControl>
                </div>
              </div>
            {/* contact */}
             <div>
              <h3>Contact Details</h3>
              <div className="row p-3">
                <TextField value={resumeDetails?.email} onChange={e=>setResumeDetails({...resumeDetails,email:e.target.value})} id="standard-basic-email" label="Email" variant="standard" />
                <TextField value={resumeDetails?.contact} onChange={e=>setResumeDetails({...resumeDetails,contact:e.target.value})} id="standard-basic-num" label="Contact Number" variant="standard" />
                <TextField value={resumeDetails?.linkedin} onChange={e=>setResumeDetails({...resumeDetails,linkedin:e.target.value})} id="standard-basic-linkedIn" label="LinkedIn Link" variant="standard" />
                <TextField value={resumeDetails?.github} onChange={e=>setResumeDetails({...resumeDetails,github:e.target.value})} id="standard-basic-github" label="Github Link" variant="standard" />
              </div>
            </div>
            {/* education */}
             <div>
              <h3>Educational Details</h3>
                <div className="row p-3">
                  <TextField value={resumeDetails?.degree} onChange={e=>setResumeDetails({...resumeDetails,degree:e.target.value})} id="standard-basic-degree" label="Bachelor's Degree" variant="standard" />
                  <TextField value={resumeDetails?.college} onChange={e=>setResumeDetails({...resumeDetails,college:e.target.value})} id="standard-basic-college" label="College/University Name" variant="standard" />
                  <TextField value={resumeDetails?.year} onChange={e=>setResumeDetails({...resumeDetails,year:e.target.value})} id="standard-basic-year" label="Year of Graduation" variant="standard" />
                </div>
              </div>
            {/* skills */}
            <div>
              <h3>Skills</h3>
              <div className='d-flex p-3'>
                <input ref={skillRef} type="text" placeholder='Add New Skill'  className='form-control'/>
                <Button onClick={()=>addSkill(skillRef.current.value)}>Add</Button>
              </div>
              <div className="d-flex p-3 justify-contet-center flex-wrap">
                {/* all skill  - duplicate*/}
                {
                  resumeDetails?.skills?.map(skill=>(
                    <Button onClick={()=>removeSkill(skill)} key={skill} variant='contained' sx={{backgroundColor:'#b0866c'}} className='m-1'>{skill} <FaXmark /></Button>
                  ))
                }
              </div>
            </div>
            {/* summary */}
            <div>
              <h3>Summary</h3>
              <div className="row p-3">
                <TextField value={resumeDetails?.summary} onChange={e=>setResumeDetails({...resumeDetails,summary:e.target.value})} id='summary' label="Summary" multiline variant='standard'></TextField>
              </div>
            </div>
            {/* update Button */}
            <button onClick={handleUpdateResume} className='btn text-light mt-3' style={{backgroundColor:'#5c2a0b'}} >Update CV</button>
          </Box>
        </Box>
      </Modal>
    </div>
  )
}

export default Edit