import { useState, useEffect } from 'react'
import axios from 'axios'

const API = '/api'

export default function Grades() {
  const [grades, setGrades] = useState([])
  const [students, setStudents] = useState([])
  const [showModal, setShowModal] = useState(false)
  const [editData, setEditData] = useState(null)
  const [form, setForm] = useState({
    studentId: '',
    subject: '',
    score: '',
    semester: '2024-1'
  })

  const subjects = ['语文', '数学', '英语', '物理', '化学', '生物', '历史', '地理', '政治']
  const semesters = ['2024-1', '2024-2', '2025-1', '2025-2']

  useEffect(() => {
    fetchGrades()
    fetchStudents()
  }, [])

  const fetchGrades = async () => {
    const res = await axios.get(`${API}/grades`)
    setGrades(res.data)
  }

  const fetchStudents = async () => {
    const res = await axios.get(`${API}/students`)
    setStudents(res.data)
  }

  const handleSubmit = async (e) => {
    e.preventDefault()
    const data = { ...form, score: Number(form.score) }
    if (editData) {
      await axios.put(`${API}/grades/${editData.id}`, data)
    } else {
      await axios.post(`${API}/grades`, data)
    }
    setShowModal(false)
    setEditData(null)
    setForm({ studentId: '', subject: '', score: '', semester: '2024-1' })
    fetchGrades()
  }

  const handleEdit = (grade) => {
    setEditData(grade)
    setForm({
      studentId: grade.studentId,
      subject: grade.subject,
      score: grade.score,
      semester: grade.semester
    })
    setShowModal(true)
  }

  const handleDelete = async (id) => {
    if (confirm('确定要删除该成绩吗？')) {
      await axios.delete(`${API}/grades/${id}`)
      fetchGrades()
    }
  }

  const openAdd = () => {
    setEditData(null)
    setForm({ studentId: '', subject: '', score: '', semester: '2024-1' })
    setShowModal(true)
  }

  const getScoreClass = (score) => {
    if (score >= 90) return 'score-high'
    if (score >= 60) return 'score-mid'
    return 'score-low'
  }

  return (
    <div>
      <h1 className="page-title">成绩管理</h1>
      
      <div className="toolbar">
        <button className="btn btn-primary" onClick={openAdd}>添加成绩</button>
      </div>

      <div className="card">
        <table className="table">
          <thead>
            <tr>
              <th>学生姓名</th>
              <th>班级</th>
              <th>科目</th>
              <th>学期</th>
              <th>成绩</th>
              <th>操作</th>
            </tr>
          </thead>
          <tbody>
            {grades.length === 0 ? (
              <tr>
                <td colSpan="6" className="empty-state">暂无数据</td>
              </tr>
            ) : grades.map(grade => (
              <tr key={grade.id}>
                <td>{grade.studentName}</td>
                <td>{grade.className || '-'}</td>
                <td>{grade.subject}</td>
                <td>{grade.semester}</td>
                <td className={`score ${getScoreClass(grade.score)}`}>{grade.score}</td>
                <td className="actions">
                  <button className="btn btn-secondary btn-sm" onClick={() => handleEdit(grade)}>编辑</button>
                  <button className="btn btn-danger btn-sm" onClick={() => handleDelete(grade.id)}>删除</button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {showModal && (
        <div className="modal-overlay" onClick={() => setShowModal(false)}>
          <div className="modal" onClick={e => e.stopPropagation()}>
            <div className="modal-header">{editData ? '编辑成绩' : '添加成绩'}</div>
            <form onSubmit={handleSubmit}>
              <div className="modal-body">
                <div className="form-group">
                  <label className="form-label">学生</label>
                  <select
                    className="form-select"
                    value={form.studentId}
                    onChange={e => setForm({ ...form, studentId: Number(e.target.value) })}
                    required
                  >
                    <option value="">请选择学生</option>
                    {students.map(s => (
                      <option key={s.id} value={s.id}>{s.name}</option>
                    ))}
                  </select>
                </div>
                <div className="form-group">
                  <label className="form-label">科目</label>
                  <select
                    className="form-select"
                    value={form.subject}
                    onChange={e => setForm({ ...form, subject: e.target.value })}
                    required
                  >
                    <option value="">请选择科目</option>
                    {subjects.map(s => (
                      <option key={s} value={s}>{s}</option>
                    ))}
                  </select>
                </div>
                <div className="form-group">
                  <label className="form-label">学期</label>
                  <select
                    className="form-select"
                    value={form.semester}
                    onChange={e => setForm({ ...form, semester: e.target.value })}
                  >
                    {semesters.map(s => (
                      <option key={s} value={s}>{s}</option>
                    ))}
                  </select>
                </div>
                <div className="form-group">
                  <label className="form-label">成绩 (0-100)</label>
                  <input
                    type="number"
                    className="form-input"
                    min="0"
                    max="100"
                    value={form.score}
                    onChange={e => setForm({ ...form, score: e.target.value })}
                    required
                  />
                </div>
              </div>
              <div className="modal-footer">
                <button type="button" className="btn btn-secondary" onClick={() => setShowModal(false)}>取消</button>
                <button type="submit" className="btn btn-primary">保存</button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  )
}
