//import React from 'react'

import { useEffect, useState } from "react"
import axios from "axios"



const ViewAllStudent = () => {

const[studData, changeData] = useState([]) 

const fetchData = async() =>{
   await axios.get("https://6a2845d84e1e783349a55d71.mockapi.io/students",{}).then(
        (res) => {
            changeData(res.data )
            console.log(res.data);
            

        }
    ).catch(
        (err) =>{
            alert("Error:", err)

        }
    )
}

useEffect(() => {
    fetchData() },[])

  return (
    <div>
      
      

      <div className="container mt-5">

        <h3>View Students</h3>
        <table className="table mt-5 table-success table-striped">
  <thead>
    <tr>
      <th scope="col">S.No</th>
      <th scope="col">Name</th>
      <th scope="col">Email</th>
      <th scope="col">Ph No</th>
      <th scope="col">Deparment</th>
      <th scope="col">Semester</th>
      <th scope="col">Gender</th>
      <th scope="col">DOB</th>
      
    </tr>
  </thead>
  <tbody>

    {studData.length >0 ? 
     studData.map((value,index)=>{
        return ( <tr key ={value.id}>
      
      <td>{index +1}</td>
      <td>{value.name}</td>
      <td>{value.email}</td>
      <td>{value.phone}</td>
      <td>{value.sem}</td>
      <td>{value.dep}</td>
      <td>{value.gender}</td>
      <td>{value.dob}</td>
      
     
    </tr>)

    })
    :

   <tr>
    <td colSpan = {8} className="text-info fw-bold">No student data!</td>
</tr>

}
    </tbody>
</table>
      </div>
    </div>
  )
}

export default ViewAllStudent
