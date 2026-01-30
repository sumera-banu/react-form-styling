import React from "react";
import { useState} from "react"
import { useNavigate,useLocation } from "react-router-dom";
import InputBox from "../components/inputBox";
import RadioButton from "../components/RadioButton";
import SelectBox from "../components/SelectBox"
import CheckBox from "../components/CheckBox";
import Button from "../components/Button";
import '@fontsource/poppins';


function Register(){

    const navigate = useNavigate();
    const location=useLocation();
    
    const[formData, setFormData]=useState(location.state || {
         firstname:"",lastname:"",dob:"",gender:"",email:"",mobile:"",subject:""  
    
      });

    const[errors, setErrors]=useState([]);

    const capitalizeName=(text)=>{
      return text.toLowerCase().split(" ").map((word)=>word.charAt(0).toUpperCase()+word.slice(1)).join(" ")}

     const getError=(field)=>{
      return errors.find((error)=>error.field===field)?.message;
     }
     
    //  const addressClass = getError("address")
    // ? "text-input error-input"
    // : "text-input";
       
    const handleChange =(e) => {

      const{name, value, type, checked}=e.target;

      let newValue=value;

      if(name==="firstname"){
        newValue=capitalizeName(value);
      }

      if(name==="lastname"){
        newValue=capitalizeName(value);
      }

      setErrors(prev=>prev.filter((err)=>err.field!==name));
      setFormData({...formData, [name]: type === "checkbox" ? checked : newValue,})
      }

    
    
      const handleSubmit = (e)=>{
        e.preventDefault();
        
        let newErrors=[];

        const regFirstName = /^[A-Za-z -.]{3,25}$/;
         if(!regFirstName.test(formData.firstname)){
          newErrors.push({
      field: "name",
      message: "Name must be 3–25 letters only"
    });
        }

        const regLastName = /^[A-Za-z -.]{3,25}$/;
         if(!regLastName.test(formData.lastname)){
          newErrors.push({
      field: "name",
      message: "Name must be 3–25 letters only"
    });
        }

         const regMobile=/^[6-9]\d{9}$/;
          if(!regMobile.test(formData.mobile)){
          newErrors.push({
      field: "mobile",
      message: "Enter valid 10-digit mobile number"
    });
        }
        
        const regEmail = /^[a-zA-Z0-9+_.-]+@[a-zA-Z0-9.-]+$/;
         if (!regEmail.test(formData.email)) {
          newErrors.push({
      field: "email",
      message: "please enter valid email"
    });
        }
    
        //  if(!formData.agree){
        //   alert("please confirm that entered data is correct");
        //   return;
        // }
     
        if(newErrors.length>0){
          setErrors(newErrors);
          return;
        }
          navigate("/result", { state: formData });
       
      }
                
      
    return(
    <>
    <div className="form">
<p>Registration Form</p>

    <form className="page" onSubmit={handleSubmit}>
      <div className="row1">
     <InputBox label="First Name: " name="firstname" value={formData.firstname} onChange={handleChange} error={getError("firstname")}/>


      <InputBox label="Last Name: " name="lastname" value={formData.lastname} onChange={handleChange} error={getError("lastname")}/>

      </div>
      <div className="row2">

        <div className="field">
        <label>Birthday</label>
        <input className="date-input" type="text"  name="dob" value={formData.dob} onChange={handleChange} />
          <i className="fa-regular fa-calendar date-icon"></i>
        
        
      </div>
       
        <RadioButton label="Gender: " name="gender" value={formData.gender}onChange={handleChange} options={["Male","Female"]}/>
       
      </div>
      <div className="row3">
     
         <InputBox label="Email: " name="email" value={formData.email} onChange={handleChange} error={getError("email")}/>
      
      
       <InputBox label="Phone Number" name="mobile" type="tel" value={formData.mobile} onChange={handleChange} error={getError("mobile")}/>
      
      </div>
      <div className="row4">
      
       <SelectBox label="Subject " name="subject" value={formData.subject} onChange={handleChange} options={["Subject1", "Subject2", "Subject3"]}/>

      
        

      
      </div>
      
      {/* <div>
        <CheckBox label="I confirm that entered data is correct" name="agree" checked={formData.agree} onChange={handleChange}/>
      </div> */}
     

      
      <div>
        <Button text="Submit" />
      </div>
       

    </form>
    </div>

    
    </>
)}

export default Register