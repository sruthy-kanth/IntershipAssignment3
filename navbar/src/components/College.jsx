//import React from 'react'

import NavBar from "./NavBar";

const College = () => {
  return (
    <div>
      <div>
        <NavBar/>
        <div className="container mt-5 border shadow rounded-3 p-5 ">
          <div className="row">
            <div className="col col-12 col-sm-12 col-md-12 col-lg-12 col-xl-12 col-xxl-12">
              <div className="row g-3">
                <h3 className="border shadow rounded-5 mt-3 text-info bg-light p-3">
                Employee Registration
              </h3>
                <div className="col col-12 col-sm-12 col-md-6 col-lg-6 col-xl-6 col-xxl-6">
                  <label htmlFor="" className="form-label">
                    Name
                  </label>
                  <input type="text" name="" id="" className="form-control" />
                </div>
                <div className="col col-12 col-sm-12 col-md-6 col-lg-6 col-xl-6 col-xxl-6">
                  <label htmlFor="" className="input-label">
                    Email
                  </label>
                  <input type="email" name="" id="" className="form-control" />
                </div>
                <div className="col col-12 col-sm-12 col-md-6 col-lg-6 col-xl-6 col-xxl-6">
                  <label htmlFor="" className="form-label">
                    Select Course
                  </label>
                  <select name="course" id="" className="form-select">
                    <option value="">Select Course</option>
                    <option value="bca">BCA</option>
                    <option value="btech-cse">B.Tech Computer Science</option>
                    <option value="bcom">B.Com</option>
                    <option value="bba">BBA</option>
                    <option value="ba-english">B.A English</option>
                    <option value="bsc-maths">B.Sc Mathematics</option>
                    <option value="bsc-physics">B.Sc Physics</option>
                    <option value="bsc-chemistry">B.Sc Chemistry</option>
                  </select>
                </div>
                <div className="col col-12 col-sm-12 col-md-6 col-lg-6 col-xl-6 col-xxl-6">
                  <label htmlFor="" className="form-label">Upload Photo(max 1MB)</label>
                  <input type="file" name="photo" id="" className="form-control" />
                </div>
                <div className="col col-12 col-sm-12 col-md-12 col-lg-12 col-xl-12 col-xxl-12">
                  <button className="btn btn-info">Submit</button>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default College;
