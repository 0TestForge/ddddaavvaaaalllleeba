import { useParams, useNavigate } from 'react-router-dom'
import { useBlogs } from '../context/BlogContext'
import './BlogDetail.css'

export default function BlogDetail() {
  const { id } = useParams()
  const navigate = useNavigate()
  const { getBlogById } = useBlogs()
  
  const blog = getBlogById(id)

  if (!blog) {
    return (
      <div className="page">
        <div className="not-found">
          <h2>Blog not found</h2>
          <button className="back-btn" onClick={() => navigate('/')}>
            ← Back to Blogs
          </button>
        </div>
      </div>
    )
  }

  return (
    <div className="page">
      <button className="back-btn" onClick={() => navigate('/')}>
        ← Back
      </button>
      
      <div className="blog-detail-card">
        <h1 className="blog-detail-title">{blog.title}</h1>
        <div className="blog-detail-meta">
          <span className="blog-id">ID: {blog.id}</span>
        </div>
        <div className="blog-detail-content">
          <h3>Description</h3>
          <p>{blog.description}</p>
        </div>
      </div>
    </div>
  )
}