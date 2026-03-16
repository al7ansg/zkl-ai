import { useState, useEffect } from 'react'
import axios from 'axios'

const API = '/api'

export default function Classes() {
  const [classes, setClasses] = useState([])
  const [showModal, setShowModal] = useState(false)
  const [editData, setEditData] = useState(null)
  const [form, setForm] = useState({
    name: '',
    grade: '',
    teacherName: ''
  })

  useEffect(() => {
    fetchClasses()
  }, [])

  const fetchClasses = async () => {
    const res = await axios.get(`${API}/classes`)
    setClasses(res.data)
  }

  const handleSubmit = async (e) => {
    e.preventDefault()
    const data = { ...form, grade: Number(form.grade) }
    if (editData) {
      await axios.put(`${API}/classes/${editData.id}`, data)
    } else {
      await axios.post(`${API}/classes`, data)
    }
    setShowModal(false)
    setEditData(null)
    setForm({ name: '', grade: '', teacherName: '' })
    fetchClasses()
  }

  const handleEdit = (cls) => {
    setEditData(cls)
    setForm({
      name: cls.name,
      grade: cls.grade,
      teacherName: cls.teacherName || ''
    })
    setShowModal(true)
  }

  const handleDelete = async (id) => {
    if (confirm('确定要删除该班级吗？')) {
      await axios.delete(`${API}/classes/${id}`)
      fetchClasses()
    }
  }

  const openAdd = () => {
    setEditData(null)
    setForm({ name: '', grade: '', teacherName: '' })
    setShowModal(true)
  }

  return (
    <div>
      <h1 className="page-title">班级管理</h1>
      
      <div className="toolbar">
        <button className="btn btn-primary" onClick={openAdd}>添加班级</button>
      </div>

      <div className="card">
        <table className="table">
          <thead>
            <tr>
              <th>班级名称</th>
              <th>年级</th>
              <th>班主任</th>
              <th>操作</th>
            </tr>
          </thead>
          <tbody>
            {classes.length === 0 ? (
              <tr>
                <td colSpan="4" className="empty-state">暂无数据</td>
              </tr>
            ) : classes.map(cls => (
              <tr key={cls.id}>
                <td>{cls.name}</td>
                <td>{cls.grade}年级</td>
                <td>{cls.teacherName || '-'}</td>
                <td className="actions">
                  <button className="btn btn-secondary btn-sm" onClick={() => handleEdit(cls)}>编辑</button>
                  <button className="btn btn-danger btn-sm" onClick={() => handleDelete(cls.id)}>删除</button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {showModal && (
        <div className="modal-overlay" onClick={() => setShowModal(false)}>
          <div className="modal" onClick={e => e.stopPropagation()}>
            <div className="modal-header">{editData ? '编辑班级' : '添加班级'}</div>
            <form onSubmit={handleSubmit}>
              <div className="modal-body">
                <div className="form-group">
                  <label className="form-label">班级名称</label>
                  <input
                    type="text"
                    className="form-input"
                    value={form.name}
                    onChange={e => setForm({ ...form, name: e.target.value })}
                    placeholder="如：高一(1)班"
                    required
                  />
                </div>
                <div className="form-group">
                  <label className="form-label">年级</label>
                  <input
                    type="number"
                    className="form-input"
                    min="1"
                    max="12"
                    value={form.grade}
                    onChange={e => setForm({ ...form, grade: e.target.value })}
                    placeholder="如：1"
                    required
                  />
                </div>
                <div className="form-group">
                  <label className="form-label">班主任</label>
                  <input
                    type="text"
                    className="form-input"
                    value={form.teacherName}
                    onChange={e => setForm({ ...form, teacherName: e.target.value })}
                    placeholder="请输入班主任姓名"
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
