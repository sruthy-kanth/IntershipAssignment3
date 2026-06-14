//import React from 'react'

import { useState } from "react"
import NavBar from "./NavBar"
import axios from "axios"

const Student = () => {

  const [input,changeInput] = useState({
    name:"",
    email:"",
    phone:"",
    dept:"",
    sem:""
  })

  const inputHandler=(e)=>{
    changeInput({...input,[e.target.name]:e.target.value})
  }

  const readValues = async() =>{
    console.log("My data ->" , input);

    await axios.post("https://6a2845d84e1e783349a55d71.mockapi.io/students",input).then(
      (res)=>{
          if(res.status===201){
            alert("Registration Successful");
          }
      }
    ).catch(
      (err) => {
          alert("Error",err);
      }
    );
  }

  return (
    <div>
      <NavBar/>
      <div className="container mt-5 shadow rounded b-3 p-5" style={{ maxwidth: "500px" }}>
        <div className="row">
          <h3 className="shadow text-warning rounded-5 mb-5 bg-light">Student Registration</h3>
          <div className="col col-12 col-sm-12 col-md-12 col-lg-12 col-xl-12 col-xxl-12">
              <div className="row g-3 shadow p-5">
                <div className="col col-12 col-sm-12 col-md-12 col-lg-12 col-xl-12 col-xxl-12">
                  <label htmlFor="" className="form-control">Name</label>
                  <input type="text" name="name" value={input.name} className="form-control" onChange={inputHandler}/>
                </div>
                <div className="col col-12 col-sm-12 col-md-6 col-lg-6 col-xl-6 col-xxl-6">
                  <label htmlFor="" className="form-control">Email</label>
                  <input type="email" name="email" value={input.email} className="form-control" onChange={inputHandler} />
                </div>
                <div className="col col-12 col-sm-12 col-md-6 col-lg-6 col-xl-6 col-xxl-6">
                  <label htmlFor="" className="form-control">Phone Number</label>
                  <input type="text" name="phone" value={input.phone} className="form-control" onChange={inputHandler} />
                </div>
                <div className="col col-12 col-sm-12 col-md-6 col-lg-6 col-xl-6 col-xxl-6">
                  <label htmlFor="" className="form-control">Department</label>
                  <select name="dept" value={input.dept} className="form-select" onChange={inputHandler}>
                    <option value="" >Select the Dept</option>
                    <option value="cs" >Computer Science</option>
                    <option value="ai" >Computer Science(AI)</option>
                    <option value="cy" >Computer Science(Cyber Security)</option>
                    <option value="aids" >Artificial Intelligence and Data Science</option>
                    <option value="ec" >Electronic and Communication Engineering</option>
                    <option value="eee" >Electrical and Electronic Engineering</option>
                    <option value="me" >Mechanical Engineering</option>
                    <option value="ce" >Civil Engineering</option>
                  </select>
                </div>
                <div className="col col-12 col-sm-12 col-md-6 col-lg-6 col-xl-6 col-xxl-6">
                  <label htmlFor="" className="form-control">Semester</label>
                  <select name="sem" value={input.sem} className="form-select" onChange={inputHandler}>
                    <option value="">Select Semester</option>
                    <option value="s1">S1</option>
                    <option value="s2">S2</option>
                    <option value="s3">S3</option>
                    <option value="s4">S4</option>
                    <option value="s5">S5</option>
                    <option value="s6">S6</option>
                    <option value="s7">S7</option>
                    <option value="s8">S8</option>
                  </select>
                </div>
                <div className="col col-12 col-sm-12 col-md-12 col-lg-12 col-xl-12 col-xxl-12">
                  <button className="btn btn-primary" onClick={readValues}>Submit</button>
                </div>
              </div>
          </div>
        </div>
      </div>
    </div>
  )
}

export default Student
