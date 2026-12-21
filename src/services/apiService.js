import axiosService from "../api/axiosService"

// save resume api: called by resumeinput component when finish button clicked.
export  const saveResumeAPI = async (resumeDetails)=>{
    return await axiosService("POST", "/resumes",resumeDetails)
}

// view resume api: called by view component when page loads.
export  const viewResumeAPI = async (resumeId)=>{
    return await axiosService("GET", `/resumes/${resumeId}`,{})
}

// get all resume api: called by saved component when page loads.
export  const getAllResumeAPI = async ()=>{
    return await axiosService("GET", `/resumes`,{})
}

// Delete   resume api: called by saved component when delete button clicked.
export  const deleteResumeAPI = async (resumeId)=>{
    return await axiosService("DELETE", `/resumes/${resumeId}`,{})
}

// edit   resume api: called by edit component when update button clicked.
export  const updateResumeAPI = async (resumeId,resumeDetails)=>{
    return await axiosService("PUT", `/resumes/${resumeId}`,resumeDetails)
}

// add  resume download api: called by View component when download button clicked.
export  const downloadResumeAPI = async (resumeDetails)=>{
    return await axiosService("POST", `/downloads`,resumeDetails)
}

// add  resume download api: called by View component when download button clicked.
export  const getAlldownloadAPI = async ()=>{
    return await axiosService("GET", `/downloads`,{})
}

