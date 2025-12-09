import { useState } from 'react'
import './App.css'
import CourseApp from './CourseApp'
// import ChipConsulting from './api/ChipConsulting'
// import temp from '../src/temps/index'
// import ProfessionalWebsite from './temps/ProfessionalWebsite'

// import ExamPaperGenerator from './components/admin/ExamPaperGenerator'

function App() {
  const [count, setCount] = useState(0)

  return (
    <>
    <div style={{width:"100%"}}>
      <CourseApp/>
      {/* <ProfessionalWebsite/> */}
      {/* <ChipConsulting/> */}
      
    </div>
    {/* <ExamPaperGenerator/> */}
    </>
  )
}

export default App
