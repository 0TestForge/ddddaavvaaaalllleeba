import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { useBlogs } from '../context/BlogContext'
import './CreateBlog.css'

export default function CreateBlog() {
  const navigate = useNavigate()
  const { addBlog } = useBlogs()
  const [formData, setFormData] = useState({
    title: '',
    description: ''
  })

  const handleSubmit = (e) => {
    e.preventDefault()
    if (formData.title && formData.description) {
      addBlog(formData)
      navigate('/')
    }
  }

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    })
  }

  return (
    <div className="page">
      <button className="back-btn" onClick={() => navigate('/')}>
        ← Back
      </button>
      
      <div className="create-card">
        <h1 className="create-title">Create new blog</h1>
        
        <form onSubmit={handleSubmit} className="create-form">
          <div className="form-group">
            <label htmlFor="title">Title</label>
            <input
              type="text"
              id="title"
              name="title"
              value={formData.title}
              onChange={handleChange}
              placeholder="Enter blog title"
              required
            />
          </div>

          <div className="form-group">
            <label htmlFor="description">Description</label>
            <textarea
              id="description"
              name="description"
              value={formData.description}
              onChange={handleChange}
              placeholder="Enter blog description"
              rows="6"
              required
            />
          </div>

          <button type="submit" className="submit-btn">
            Create
          </button>
        </form>
      </div>
    </div>
  )
}