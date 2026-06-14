//import React from 'react'

import NavBar from "./NavBar"

const Hospital = () => {
  return (
    <div>
        <NavBar/>
       <div className="container shadow mt-5 border p-5" style={{width:500}}>
        <div className="row">
          <div className="col col-12 col-sm-12 col-md-12 col-lg-12 col-xl-12 col-xxl-12">
            <div className="row g-3">
              <h2 className="border p-2 shadow rounded-3 bg-light text-warning">Hospital Registation</h2>
              <div className="col col-12 col-sm-12 col-md-12 col-lg-12 col-xl-12 col-xxl-12">
                <label htmlFor="" className="from-label">Patient Name</label>
                <input type="text" className="form-control" />
              </div>
              <div className="col col-12 col-sm-12 col-md-12 col-lg-12 col-xl-12 col-xxl-12">
                <label htmlFor="" className="form-label">Age</label>
                <input type="text" className="form-control" />
              </div>
              <div className="col col-12 col-sm-12 col-md-12 col-lg-12 col-xl-12 col-xxl-12">
                <div>
                  <label htmlFor="" className="form-label">Gender</label>
                </div>
                <div className="rounded p-1 border ">
                  <label htmlFor="" className="form-label me-1 ">Male</label>           
                  <input type="radio" name="gender" id="" className="form-check-input me-2" />
                  <label htmlFor="" className="form-label me-1">Female</label>
                  <input type="radio" name="gender" id="" className="form-check-input me-2" />
                  <label htmlFor="" className="form-label me-1">Others</label>
                  <input type="radio" name="gender" id="" className="form-check-input" />
                </div>           
                
              </div>
              <div className="col col-12 col-sm-12 col-md-12 col-lg-12 col-xl-12 col-xxl-12">
                <label htmlFor="" className="from-label">Contact Number</label>
                <input type="text" name="" id="" className="form-control" />
              </div>
              <div className="col col-12 col-sm-12 col-md-12 col-lg-12 col-xl-12 col-xxl-12">
                <button className="btn btn-primary">Submit</button>
              </div>
              <div className="col col-12 col-sm-12 col-md-12 col-lg-12 col-xl-12 col-xxl-12"></div>
            </div>
          </div>
        </div>
       </div>
    </div>
  )
}

export default Hospital
