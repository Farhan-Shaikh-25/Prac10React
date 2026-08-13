import {useState} from 'react'
import { Link } from 'react-router-dom'

function MarksForm({students, setStudents}) {
    const [selStudent, setSelStudent] = useState({})
  
    const [name, setName] = useState('')
    const [sid, setSid] = useState('')
    const [semester, setSemester] = useState('')
    const [subject, setSubject] = useState('')
    const [ese, setEse] = useState(0)
    const [ica, setIca] = useState(0)
    const [total, setTotal] = useState(0)
    const [credits, setCredits] = useState(4)
  
    const handleSearch = () => {
      setSelStudent({})
      const s = students.find(u => u.name == name && u.sid == sid)
      if(s) {
        setSelStudent(s)
        setSemester(s.semester || '')
      }
    }
  
    const addMarks = () => {
      const e = parseInt(ese)
      const i = parseInt(ica)
      const t = e + i
      const c = parseInt(credits)
      setTotal(t)
  
      const st = {
        ...selStudent,
        total: selStudent.total + t,
        credits: selStudent.credits + c,
        exam: [ 
          ...selStudent.exam, 
          {
            Semester: semester,
            Subject: subject,
            ESE: e,
            ICA: i,
            Total: t,
            Credits: c,
          }
        ],
      }
  
      setSelStudent(st)
      console.log(st)
  
      setStudents(prev => prev.map(
        s => (
          s.sid == selStudent.sid ? st : s
        )
      ))
  
      setSubject('')
      setEse(0)
      setIca(0)
    }
  
    return(
      <>
      <Link to="/result">Result Page</Link>
      <div>
        Name:
        <input type="text" value={name} onChange={e => setName(e.target.value)}/><br/>
        Student id: 
        <input type="text" value={sid} onChange={e => setSid(e.target.value)}/><br/>
        <button onClick={handleSearch}>Search</button>
      </div>
  
      { selStudent.name &&
      <div>
        Semester: 
        <input type="text" value={semester} onChange={e => setSemester(e.target.value)}/><br/>
        Subject: 
        <input type="text" value={subject} onChange={e => setSubject(e.target.value)}/><br/>
        ESE: 
        <input type="number" min='10' max='60' value={ese} onChange={e => setEse(e.target.value)} required/><br/>
        ICA: 
        <input type="number" min='10' max='40' value={ica} onChange={e => setIca(e.target.value)} required/><br/>
        Credits: 
        <input type="number" value={credits} onChange={e => setCredits(e.target.value)}/><br/>
        Total: 
        <input type="text" value={total} readOnly/><br/>  
        <button onClick={addMarks}>Add Marks</button>
  
        {selStudent.exam && selStudent.exam.length > 0 && (
          <div>
            <h3>Added Exam Marks:</h3>
            { selStudent.sid == sid && selStudent.exam.map((ex, index) => (
              <div key={index}>
                Sem {ex.Semester} {ex.Subject} - ESE: {ex.ESE}, ICA: {ex.ICA}, Total: {ex.Total}, Credits: {ex.Credits}
              </div>
            ))}
          </div>
        )}
      </div>
      }
      </>
    )
}

export default MarksForm