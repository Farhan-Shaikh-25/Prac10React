    import {useState} from 'react'
    import { Link } from 'react-router-dom'

    const Grades = {O: 10, A: 7, C: 4, F: 0}

    function getGrade(total){
        if(total > 90) return 'O'
        if(total > 80) return 'A'
        if(total > 60) return 'C'
        return 'F'
    }

    function getGp(grade){
        return Grades[grade]
    }



    function ResultPage({students}) {
    const [sid, setSid] = useState('')
    const [std, setStd] = useState({})
    const [sem, setSem] = useState('1')

    
    const handleSearch = () => {
        const s = students.find(u => u.sid == sid)
        if(s) setStd(s)
    }

    const selSem = std.exam?.filter((e) => e.Semester == sem)
    const gps = selSem?.map((e) => getGp(getGrade(e.Total)) * e.Credits)
    const crds = selSem?.reduce((s,c) => s+c.Credits, 0)
    const gpa = (gps?.reduce((s,c) => s+c, 0) / crds )

    return (
        <>
            <Link to="/">Go Back</Link><br/>
            Student id: <input type='text' value={sid} onChange={e => setSid(e.target.value)}/>
            <button onClick={handleSearch}>Search</button>
            {
                std.name &&
                <div>
                    Select Semester: 
                    <select value={sem} onChange={e => setSem(e.target.value)}>
                        <option value="1">Semester 1</option>
                        <option value="2">Semester 2</option>
                        <option value="3">Semester 3</option>
                        <option value="4">Semester 4</option>
                        <option value="5">Semester 5</option>
                        <option value="6">Semester 6</option>
                    </select>
                    { sem.length && 
                        <table border='1'>
                            <thead>
                                <tr>
                                    <th>Subject</th>
                                    <th>ESE</th>
                                    <th>ICA</th>
                                    <th>Total</th>
                                    <th>Credits</th>
                                    <th>Grade</th>
                                    <th>Grade Point</th>
                                    <th>Grade Point * Credits</th>
                                </tr>
                            </thead>
                            <tbody>
                                { selSem.map(
                                    e => {
                                        if(e.Semester != sem ) return <tr align='center'><td colSpan={7}>No Data Found</td></tr>

                                        const g = getGrade(e.Total)
                                        const gp = getGp(g)
                                        gps.push(gp*e.Credits)

                                        return (
                                            <tr>
                                                <td>{e.Subject}</td>
                                                <td>{e.ESE}</td>
                                                <td>{e.ICA}</td>
                                                <td>{e.Total}</td>
                                                <td>{e.Credits}</td>
                                                <td>{g}</td>
                                                <td>{gp}</td>
                                                <td>{gp * e.Credits}</td>
                                            </tr>
                                        )
                                    }
                                )}
                                <tr align='center'>
                                    <td colSpan={8}>CGPA: {gpa ? gpa: 'NA'} | {gpa > 7 ? "Pass": "Fail"} </td>
                                </tr>
                            </tbody>
                        </table>
                    }
                </div>
            }
        </>
    )
    }

    export default ResultPage