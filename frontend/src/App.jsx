import { Routes, Route, Link } from 'react-router-dom'
import Students from './pages/Students'
import Grades from './pages/Grades'
import Classes from './pages/Classes'

function App() {
  return (
    <div className="app">
      <nav className="navbar">
        <div className="nav-brand">学生管理系统</div>
        <div className="nav-links">
          <Link to="/">学生管理</Link>
          <Link to="/grades">成绩管理</Link>
          <Link to="/classes">班级管理</Link>
        </div>
      </nav>
      <main className="main-content">
        <Routes>
          <Route path="/" element={<Students />} />
          <Route path="/grades" element={<Grades />} />
          <Route path="/classes" element={<Classes />} />
        </Routes>
      </main>
    </div>
  )
}

export default App
