import { useNavigate } from 'react-router-dom'
import './BlogCard.css'

export default function BlogCard({ blog }) {
  const navigate = useNavigate()

  return (
    <div className="blog-card">
      <h3 className="blog-card-title">{blog.title}</h3>
      <p className="blog-card-description">
        {blog.description.length > 100 
          ? `${blog.description.substring(0, 100)}...` 
          : blog.description}
      </p>
      <button 
        className="show-more-btn"
        onClick={() => navigate(`/blog/${blog.id}`)}
      >
        Show more
      </button>
    </div>
  )
}