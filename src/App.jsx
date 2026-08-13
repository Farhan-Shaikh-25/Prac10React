import { useState } from "react"
import MarksForm from "./component/MarksForm"
import { BrowserRouter, Route, Routes } from "react-router-dom"
import ResultPage from "./component/ResultPage"

export default function App(){

  const [students, setStudents] = useState([
    {
      name: "Alex",
      sid: 1,
      total: 0,
      credits: 0,
      exam: [],
    },
    {
      name: "Sam",
      sid: 2,
      total: 0,
      credits: 0,
      exam: [],
    },
  ])

  return(
    <BrowserRouter>
      <h1>Practical 10</h1>
      <Routes>
        <Route path="/" element={<MarksForm students={students} setStudents={setStudents}/>}/>
        <Route path="/result" element={<ResultPage students={students}/>}/>
      </Routes>
    </BrowserRouter>
  )
}