//import React from 'react'

import NavBar from "./NavBar";

const Event = () => {
  return (
    <div>
      
        <NavBar/>
      <div className="container mt-5 border shadow rounded-3 p-5 ">
        <div className="row">
          <h3 className="bg-light p-2 mt-5 mb-4 rounded text-warning">Event Registration</h3>
          <div className="col col-12 col-sm-12 col-md-12 col-lg-12 col-xl-12 col-xxl-12">
            <div className="row g-3">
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
                  Event Type
                </label>
                <select name="event" id="" className="form-select">
                  <option value="">Select Event Type</option>
                  <option value="workshop">Workshop</option>
                  <option value="seminar">Seminar</option>
                  <option value="conference">Conference</option>
                  <option value="cultural">Cultural Event</option>
                  <option value="sports">Sports Event</option>
                  <option value="technical">Technical Fest</option>
                </select>
              </div>
              <div className="col col-12 col-sm-12 col-md-6 col-lg-6 col-xl-6 col-xxl-6">
                <label htmlFor="" className="form-label">Date</label>
                <input type="date" name="" id="" className="form-control" />
              </div>
              <div className="col col-12 col-sm-12 col-md-12 col-lg-12 col-xl-12 col-xxl-12">
                <button className="btn btn-warning">Submit</button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Event;
