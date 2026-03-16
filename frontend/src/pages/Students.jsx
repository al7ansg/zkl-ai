import { useState, useEffect } from 'react'
import axios from 'axios'

const API = '/api'

export default function Students() {
  const [students, setStudents] = useState([])
  const [classes, setClasses] = useState([])
  const [search, setSearch] = useState('')
  const [showModal, setShowModal] = useState(false)
  const [editData, setEditData] = useState(null)
  const [form, setForm] = useState({
    name: '',
    gender: 'male',
    birthDate: '',
    classId: '',
    phone: '',
    address: ''
  })

  useEffect(() => {
    fetchStudents()
    fetchClasses()
  }, [])

  const fetchStudents = async () => {
    const res = await axios.get(`${API}/students`)
    setStudents(res.data)
  }

  const fetchClasses = async () => {
    const res = await axios.get(`${API}/classes`)
    setClasses(res.data)
  }

  const handleSearch = async () => {
    const res = await axios.get(`${API}/students?search=${search}`)
    setStudents(res.data)
  }

  const handleSubmit = async (e) => {
    e.preventDefault()
    if (editData) {
      await axios.put(`${API}/students/${editData.id}`, form)
    } else {
      await axios.post(`${API}/students`, form)
    }
    setShowModal(false)
    setEditData(null)
    setForm({ name: '', gender: 'male', birthDate: '', classId: '', phone: '', address: '' })
    fetchStudents()
  }

  const handleEdit = (student) => {
    setEditData(student)
    setForm({
      name: student.name,
      gender: student.gender,
      birthDate: student.birthDate || '',
      classId: student.classId || '',
      phone: student.phone || '',
      address: student.address || ''
    })
    setShowModal(true)
  }

  const handleDelete = async (id) => {
    if (confirm('确定要删除该学生吗？')) {
      await axios.delete(`${API}/students/${id}`)
      fetchStudents()
    }
  }

  const openAdd = () => {
    setEditData(null)
    setForm({ name: '', gender: 'male', birthDate: '', classId: '', phone: '', address: '' })
    setShowModal(true)
  }

  return (
    <div>
      <h1 className="page-title">学生管理</h1>
      
      <div className="toolbar">
        <input
          type="text"
          className="search-input"
          placeholder="搜索学生姓名或手机号..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          onKeyDown={(e) => e.key === 'Enter' && handleSearch()}
        />
        <button className="btn btn-primary" onClick={handleSearch}>搜索</button>
        <button className="btn btn-primary" onClick={openAdd}>添加学生</button>
      </div>

      <div className="card">
        <table className="table">
          <thead>
            <tr>
              <th>姓名</th>
              <th>性别</th>
              <th>班级</th>
              <th>出生日期</th>
              <th>手机号</th>
              <th>操作</th>
            </tr>
          </thead>
          <tbody>
            {students.length === 0 ? (
              <tr>
                <td colSpan="6" className="empty-state">暂无数据</td>
              </tr>
            ) : students.map(student => (
              <tr key={student.id}>
                <td>{student.name}</td>
                <td>
                  <span className={`badge badge-${student.gender}`}>
                    {student.gender === 'male' ? '男' : '女'}
                  </span>
                </td>
                <td>{student.className || '-'}</td>
                <td>{student.birthDate || '-'}</td>
                <td>{student.phone || '-'}</td>
                <td className="actions">
                  <button className="btn btn-secondary btn-sm" onClick={() => handleEdit(student)}>编辑</button>
                  <button className="btn btn-danger btn-sm" onClick={() => handleDelete(student.id)}>删除</button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {showModal && (
        <div className="modal-overlay" onClick={() => setShowModal(false)}>
          <div className="modal" onClick={e => e.stopPropagation()}>
            <div className="modal-header">{editData ? '编辑学生' : '添加学生'}</div>
            <form onSubmit={handleSubmit}>
              <div className="modal-body">
                <div className="form-group">
                  <label className="form-label">姓名</label>
                  <input
                    type="text"
                    className="form-input"
                    value={form.name}
                    onChange={e => setForm({ ...form, name: e.target.value })}
                    required
                  />
                </div>
                <div className="form-group">
                  <label className="form-label">性别</label>
                  <select
                    className="form-select"
                    value={form.gender}
                    onChange={e => setForm({ ...form, gender: e.target.value })}
                  >
                    <option value="male">男</option>
                    <option value="female">女</option>
                  </select>
                </div>
                <div className="form-group">
                  <label className="form-label">班级</label>
                  <select
                    className="form-select"
                    value={form.classId}
                    onChange={e => setForm({ ...form, classId: e.target.value })}
                  >
                    <option value="">请选择班级</option>
                    {classes.map(c => (
                      <option key={c.id} value={c.id}>{c.name}</option>
                    ))}
                  </select>
                </div>
                <div className="form-group">
                  <label className="form-label">出生日期</label>
                  <input
                    type="date"
                    className="form-input"
                    value={form.birthDate}
                    onChange={e => setForm({ ...form, birthDate: e.target.value })}
                  />
                </div>
                <div className="form-group">
                  <label className="form-label">手机号</label>
                  <input
                    type="text"
                    className="form-input"
                    value={form.phone}
                    onChange={e => setForm({ ...form, phone: e.target.value })}
                  />
                </div>
                <div className="form-group">
                  <label className="form-label">地址</label>
                  <input
                    type="text"
                    className="form-input"
                    value={form.address}
                    onChange={e => setForm({ ...form, address: e.target.value })}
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
