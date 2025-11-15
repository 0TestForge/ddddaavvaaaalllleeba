import { useBlogs } from '../context/BlogContext'
import BlogCard from '../components/BlogCard'
import { useNavigate } from 'react-router-dom'
import './HomePage.css'

export default function HomePage() {
  const { blogs } = useBlogs()
  const navigate = useNavigate()

  return (
    <div className="page">
      <div className="page-header">
        <h1 className="page-title">Blogs</h1>
        <button 
          className="create-btn"
          onClick={() => navigate('/create')}
        >
          Create New Blog
        </button>
      </div>
      
      <div className="blogs-grid">
        {blogs.map(blog => (
          <BlogCard key={blog.id} blog={blog} />
        ))}
      </div>
    </div>
  )
}