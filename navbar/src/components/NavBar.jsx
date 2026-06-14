//import React from 'react'

const NavBar = () => {
  return (
    <div>
      <div className="container">
        <nav class="navbar navbar-expand-lg bg-body-tertiary "data-bs-theme="dark">
          <div class="container-fluid">
            <a class="navbar-brand" href="/">
              Home
            </a>
            <button
              class="navbar-toggler"
              type="button"
              data-bs-toggle="collapse"
              data-bs-target="#navbarNav"
              aria-controls="navbarNav"
              aria-expanded="false"
              aria-label="Toggle navigation"
            >
              <span class="navbar-toggler-icon"></span>
            </button>
            <div class="collapse navbar-collapse" id="navbarNav">
              <ul class="navbar-nav">
                <li class="nav-item">
                  <a class="nav-link" href="/student">
                    Student Registration
                  </a>
                </li>
                <li class="nav-item">
                  <a class="nav-link" href="/emp">
                    Employee Registration
                  </a>
                </li>
                <li class="nav-item">
                  <a class="nav-link" href="/hosp">
                    Hospital Registration
                  </a>
                </li>
                <li class="nav-item">
                  <a class="nav-link" href="/job">
                    Job Application
                  </a>
                </li>
                <li class="nav-item">
                  <a class="nav-link" href="/event">
                    Event Registration
                  </a>
                </li>
                <li class="nav-item">
                  <a class="nav-link" href="/college">
                    College Admission
                  </a>
                </li>
                <li class="nav-item">
                  <a class="nav-link" href="/view">
                    View Data
                  </a>
                </li>
              </ul>
            </div>
          </div>
        </nav>
      </div>
    </div>
  );
};

export default NavBar;
