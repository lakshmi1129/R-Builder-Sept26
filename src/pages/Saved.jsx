import React, { useEffect, useMemo, useState } from 'react'
import { FaBackward, FaForward, FaSearch, FaTrashAlt } from 'react-icons/fa'
import { Link } from 'react-router-dom'
import { getAllResumeAPI ,deleteResumeAPI} from '../services/apiService'

function Saved() {

  const [allresumes,setAllResumes] = useState([])
  const [dummyAllresumes,setDummyAllResumes] = useState([])
  const [searchKey,setSearchKey] = useState("")
  // pagination
  const [currentPage, setCurrentPage] = useState(1)
  const rowsPerPage = 4
  const lastIndexOfCurrentPage = currentPage * rowsPerPage
  const firstIndexOfCurrentPage = lastIndexOfCurrentPage-rowsPerPage
  const currentResumes = allresumes.slice(firstIndexOfCurrentPage,lastIndexOfCurrentPage)
  const totalPages = Math.ceil(allresumes.length/rowsPerPage)
  

  useEffect(()=>{
     getAllresumes()
  },[])

  const searchOutput =useMemo(()=>{
    setAllResumes(dummyAllresumes.filter(item=>item.job.toLowerCase().includes(searchKey.toLowerCase())))
  },[searchKey])

const getAllresumes = async()=>{
  const response = await getAllResumeAPI()
  if(response.status==200){
    setAllResumes(response.data)
    setDummyAllResumes(response.data)
  }
}

const removeResume = async (id)=>{
  if(confirm("Are you sure, Do you want to delete the Resume?")){
    const response = await deleteResumeAPI(id)
    if(response.status==200){
      getAllresumes()
    }
  }
}


  return (
    <div className='my-5 container justify-content-center align-items-center flex-column'>
      <h3>All Saved Resumes</h3>
      <p style={{textAlign:"justify"}} className='my-5'>Lorem, ipsum dolor sit amet consectetur adipisicing elit. Laborum odit amet culpa deserunt qui impedit sapiente sint. Nulla iusto ducimus soluta error deserunt labore et qui beatae, similique corporis eaque?
      Itaque fugit dignissimos deleniti maxime laboriosam saepe quam fuga tempore nesciunt accusantium excepturi illum, magni animi, earum dolorem possimus rem quod labore cupiditate totam autem temporibus recusandae. Saepe, amet quo?</p>
      <div className='d-flex justify-content-center align-items-center w-50 mb-5 '>
        <input onChange={(e)=>{setSearchKey(e.target.value);setCurrentPage(1)}} type="text" placeholder='Search Candidate by their Job Roles' className='form-control' />
        <FaSearch  style={{marginLeft:'30px'}}/>
      </div>
      <table className="table table-hover table-striped">
        <thead>
          <tr className='table-dark'>
            <th>#</th>
            <th>Resume</th>
            <th>Job Role</th>
            <th>...</th>
          </tr>
        </thead>
        <tbody>
          {/* duplicate */}
         {
          currentResumes?.length>0 ?
          currentResumes?.map((resume,index)=>(
             <tr>
                <td>{index+1}</td>
                <td><Link to={`/resumes/${resume?.id}`}>{resume?.fullName.toUpperCase()}</Link></td>
                <td>{resume?.job.toUpperCase()}</td>
                <td> <button onClick={()=>removeResume(resume?.id)} className='btn text-danger'><FaTrashAlt /></button></td>
              </tr>
          ))
          :
          <tr className='text-center' colSpan="4"><td>No Resumes Added Yet!!!</td></tr>
         }
        </tbody>
      </table>

      {/* pagination */}
      <div className='d-flex align-items-center justify-content-center'>
        <button className='btn' onClick={()=>setCurrentPage(currentPage-1)} disabled={currentPage==1}><FaBackward/></button>
        {currentPage} of {totalPages}
        <button onClick={()=>setCurrentPage(currentPage+1)} disabled={currentPage==totalPages || totalPages==0} className='btn'><FaForward/></button>
      </div>
      
    </div>
  )
}

export default Saved