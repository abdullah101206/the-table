import { useState } from 'react'
import './App.css'
import Table1 from './Components/Table1/table1'
import Table2 from './Components/Table2/table2'
import Table3 from './Components/Table3/table3'
// import Practicetable from './Components/Practicetable/Practicetable.jsx'
import { Route, Routes } from 'react-router-dom'
// import { RiTable3 } from 'react-icons/ri'

function App() {

  return (
    <>
      {/* <Practicetable /> */}
      <Routes>
        <Route path="/" element={<Table1 />} />
        <Route path="/table1" element={<Table1 />} />
        <Route path="/table2" element={<Table2 />} />
        <Route path="/table3" element={<Table3 />} />
      </Routes>
    </>
  )
}

export default App