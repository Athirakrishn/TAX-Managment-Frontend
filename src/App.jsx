import React, { useEffect, useState } from 'react'
import { Route, Routes } from 'react-router-dom'
import Loader from './components/Loader'
import Home from './pages/Home'
import AddEdit from './pages/AddEdit'

function App() {
  const [loading, setLoading] = useState(true)
    useEffect(() => {
    setTimeout(() => {
      setLoading(false)
    }, 7000)
  }, [])
  return (
   <>
   
 <Routes>
     <Route path='/' element={loading ? <Loader /> : <  Home />} />
       <Route path='/add' element={<AddEdit />} />
  <Route path='/:taxCode/edit' element={<AddEdit />} />
 </Routes>
   
   </>
  )
}

export default App