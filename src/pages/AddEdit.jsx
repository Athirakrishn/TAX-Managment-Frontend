import React, { useEffect, useState } from 'react'
import { useNavigate, useParams } from 'react-router-dom'
import { addTaxAPI, UpdateTaxAPI } from '../services/allAPI'

function AddEdit() {
  const navigate = useNavigate()
  const {id} = useParams()

  const[taxDetails,setTaxDetails]=useState({
    taxName:"",taxCode:"",taxType:"",taxRate:"",description:"",status:""
  })
console.log(taxDetails);


const handleReset=()=>{setTaxDetails({ taxName:"",taxCode:"",taxType:"",taxRate:"",description:"",status:""})}

const handleAdd = async (e) => {
  e?.preventDefault()

  const { taxName,taxCode,taxType,taxRate,description,status } = taxDetails

  if (!taxName|| !taxCode|| !taxType|| !taxRate|| !description|| !status) {
    alert("please fill the form completely")
    return
  }

  const result = await addTaxAPI(taxDetails)

  if (result.status === 200) {
    alert("Tax added Successfully!!!")
    handleReset()
    navigate('/')
  } else {
    alert("something went wrong!!!")
  }
}




const handleUpdate = async()=>{
  const {taxName,taxCode,taxType,taxRate,description,status }= taxDetails
  if(!taxName|| !taxCode|| !taxType|| !taxRate|| !description|| !status){
    alert("please fill the form completely")
  }else{
    const result= await UpdateTaxAPI(id,taxDetails)
    if(result.status==200){
      alert("tax updated Successfully!!!")
      handleReset()
      navigate('/')
  }else{
    alert("something went wrong!!!")
      handleReset()
  }
}}



  return (
    <>
      <div>

        <div className="flex justify-center m-20">
       
        <form className="bg-white p-8 rounded-lg shadow-lg w-[400px]">

        {  id ?   
           <h1 className="text-2xl font-bold text-center mb-6">
              Add Tax 
            </h1>
            :
               <h1 className="text-2xl font-bold text-center mb-6">
                Edit Tax
            </h1>}
       

    <div className='flex'>
            <div className="m-2">
              <label className="block mb-2 font-semibold">Tax Name</label>
              <input value={taxDetails.taxName} onChange={e=>setTaxDetails({...taxDetails,taxName:e.target.value})}type="text" placeholder="Enter Tax Name" className="w-full border p-3 rounded-lg outline-none" />
            </div>
             <div className="m-2">
              <label className="block mb-2 font-semibold">Tax Code</label>
              <input value={taxDetails.taxCode} onChange={e=>setTaxDetails({...taxDetails,taxCode:e.target.value})}type="text" placeholder="Enter Tax Code" className="w-full border p-3 rounded-lg outline-none" />
            </div>
</div>
    <div className='flex'>
            <div className="m-2">
              <label className="block mb-2 font-semibold">Tax Type</label>
              <input value={taxDetails.taxType} onChange={e=>setTaxDetails({...taxDetails,taxType:e.target.value})}type="text" placeholder="Enter Tax Type" className="w-full border p-3 rounded-lg outline-none" />
            </div>
             <div className="m-2">
              <label className="block mb-2 font-semibold">Tax Rate</label>
              <input value={taxDetails.taxRate} onChange={e=>setTaxDetails({...taxDetails,taxRate:e.target.value})}type="text" placeholder="Enter taxRate" className="w-full border p-3 rounded-lg outline-none" />
            </div>
</div>
    <div className='flex'>
            <div className="m-2">
              <label className="block mb-2 font-semibold">description</label>
              <input value={taxDetails.description} onChange={e=>setTaxDetails({...taxDetails,description:e.target.value})}type="text" placeholder="Enter description" className="w-full border p-3 rounded-lg outline-none" />
            </div>
             <div className="m-2">
              <label className="block mb-2 font-semibold">status</label>
              <input value={taxDetails.status} onChange={e=>setTaxDetails({...taxDetails,status:e.target.value})}type="text" placeholder="Enter status" className="w-full border p-3 rounded-lg outline-none" />
            </div>
</div>

<div className='flex '>
      <button type='button' className="m-4 w-full bg-red-800 text-white p-3 rounded-lg hover:bg-blue-600">Reset</button>
  
           {id? <button type='button' className="m-4 w-full bg-green-700 text-white p-3 rounded-lg hover:bg-blue-600"  onClick={handleUpdate}>EDIT</button>
           : <button type='button' className=" m-4 w-full bg-green-700 text-white p-3 rounded-lg hover:bg-blue-600" onClick={handleAdd}>ADD</button>}
</div>
        </form>

        </div>
      </div>

    </>
  )
}

export default AddEdit