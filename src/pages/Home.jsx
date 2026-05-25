import React, { useEffect, useState } from 'react'
import Header from '../components/Header'
import Footer from '../components/Footer'
import Pagination from '../components/Pagination'
import { getAllTaxAPI, removeTaxAPI } from '../services/allAPI'
import { useNavigate, useParams } from 'react-router-dom'
// import { Navigate } from 'react-router-dom'
function Home() {
    const [allTaxes,setAllTaxes]=useState([])
 useEffect(()=>{
  viewAllTaxes()
 },[])

   const navigate =useNavigate()

const { taxCode } = useParams()

useEffect(() => {
  if (taxCode) {
    viewSingleTax()
  }
}, [taxCode])

const viewSingleTax = async () => {

  const result = await singleTaxAPI(taxCode)

  if (result.status === 200) {
    setTaxDetails(result.data)
  }
}

 const handleAddTax = ()=>{
    navigate(`/add`)
  }
 

 //all taxes
 const viewAllTaxes = async()=>{
   const result= await getAllTaxAPI()
   if(result.status==200){
     setAllTaxes(result.data)
   } 
 }

  const handleEditTax = (taxCode) => {
  navigate(`/${taxCode}/edit`)
}

const removeTax = async (taxCode) => {

  const result = await removeTaxAPI(taxCode)

  if (result.status == 200) {
    viewAllTaxes()
  }
}



  return (
  <>
  <Header/>
  <div className='bg-blue-100 min-h-screen'>

<div className='p-10'>
        <h1 className="text-3xl font-bold text-center mb-8">
          Tax Management System
        </h1>
      <button className='bg-yellow-500 m-3 p-3 rounded' onClick={handleAddTax} >+ADD TAX</button>
        <div className="overflow-x-auto">
          <table className="w-full bg-white shadow-md rounded-lg overflow-hidden">
            <thead className="bg-blue-500 text-white">
              <tr >
                <th className="p-3">No</th>
                <th className="p-3">Tax Name</th>
                <th className="p-3">Tax Code</th>
                <th className="p-3">Tax Rate</th>
                <th className="p-3">Description</th>
                <th className="p-3">Status</th>
                
                <th>....</th>
              </tr>
            </thead>
  
<tbody>
  {allTaxes?.length > 0 ? (
    allTaxes.map((tax, index) => (
      <tr
        key={tax?.taxCode}
        className="text-center border-b hover:bg-gray-100"
      >
        <td className="p-3">{index + 1}</td>

        <td className="p-3">{tax?.taxName}</td>
        <td className="p-3">{tax?.taxCode}</td>
        <td className="p-3">{tax?.taxRate}</td>
        <td className="p-3">{tax?.description}</td>
        <td className="p-3">{tax?.status}</td>

        <td>
          <div
            className="text-green-600 cursor-pointer"
            onClick={() => handleEditTax(tax?.taxCode)}
          >
            Edit
          </div>

          <div
            className="text-red-600 cursor-pointer"
         onClick={() => removeTax(tax?.taxCode)}
          >
            Delete
          </div>
        </td>
      </tr>
    ))
  ) : (
    <tr>
      <td colSpan="7" className="text-center p-4">
        No Taxes
      </td>
    </tr>
  )}
</tbody>

          </table>
        </div>
</div>

</div>
<Pagination  className='mb-10'/>
  
  <Footer/>
  </>
  )
}

export default Home