import { useState } from 'react'
import Form from './Form'
import { Routes, Route } from 'react-router-dom'
import Dashboard from './Dashboard'
import Record from './Record'
import Layout from './Layout'
import { Trainer } from './Trainer'
import { TrainerForm } from './TrainerForm'
import Contactus from './Contact'

function App() {

  return (
    <>
      <Routes>
        <Route path='/' element={<Layout />} >
        <Route index element={<Dashboard />} />
        <Route path='/Form' element={<Form />} />
        <Route path='/record'  element={<Record />}  />
        <Route path='/Trainerdetail'  element={<Trainer />} />
        <Route  path='/Trainerform'  element={<TrainerForm />} />
         <Route  path='/Contact'  element={<Contactus />} />
         </Route>
      </Routes>
    </>
  )
}

export default App
