import React, { useState } from "react"
import { useLocation,useNavigate } from "react-router-dom"
function Result() {

    const navigate=useNavigate();
    const location = useLocation();

     const formData = location.state;
      
     const ageCalculator=(dob)=>{
      const today=new Date();
      const birthDate=new Date(formData.dob);

      let age=today.getFullYear()-birthDate.getFullYear();
      const month=today.getMonth()-birthDate.getMonth();
      if(month<0 || (today.getMonth()-birthDate.getMonth())<today.getMonth()){
        age=age-1;
      }
      return age;
      
    }

    let age=ageCalculator(formData.dob);

  if (!formData) {
    return <h3>No data found. Please submit the form.</h3>;
  }

return(
    <>
    <div className="form">
          <h2>Submitted Details</h2>
            <div className="resultpage">
            <p><b>First Name:</b> {formData.firstname}</p>
            <p><b>Last Name:</b> {formData.lastname}</p>
            <p><b>Birth Date:</b> {formData.dob} </p>
            <p><b>Gender:</b> {formData.gender}</p>
            <p><b>Mobile No:</b> {formData.mobile}</p>
            <p><b>Email:</b> {formData.email}</p>
            <p><b>Subject:</b> {formData.subject}</p>
            <p><b>Age:</b>{age}</p>

            <button className="back-button" onClick={() => navigate("/register", {state:formData})}>Back</button>
            </div>
         </div>
        </>

)
    
}

export default Result