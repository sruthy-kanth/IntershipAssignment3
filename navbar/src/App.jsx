import { BrowserRouter, Route, Routes } from 'react-router-dom'
import './App.css'
import Home from './components/Home'
import Student from './components/Student'
import Employee from './components/Employee'
import Hospital from './components/Hospital'
import Job from './components/Job'
import Event from './components/Event'
import College from './components/College'
import ViewAllStudents from '../../../form/src/components/ViewAllStudents'


function App() {

  return (
    <>
        <BrowserRouter>
          <Routes>
              <Route path="/" element={<Home/>} />
              <Route path="/student" element={<Student/>} />
              <Route path="/emp" element={<Employee/>} />
              <Route path="/hosp" element={<Hospital/>} />
              <Route path="/job" element={<Job/>} />
              <Route path="/event" element={<Event/>} />
              <Route path="/college" element={<College/>} />
              <Route path="/view" element={<ViewAllStudents />} />

          </Routes>
        </BrowserRouter>
    </>
  )
}

export default App
