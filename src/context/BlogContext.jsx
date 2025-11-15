import { createContext, useContext, useState } from 'react'

const BlogContext = createContext()

export const useBlogs = () => {
  const context = useContext(BlogContext)
  if (!context) {
    throw new Error('useBlogs must be used within BlogProvider')
  }
  return context
}

export const BlogProvider = ({ children }) => {
  const [blogs, setBlogs] = useState([
    {
      id: 1,
      title: 'Getting Started with React',
      description: 'Learn the basics of React and how to build your first component. This comprehensive guide will take you through all the essential concepts you need to know.'
    },
    {
      id: 2,
      title: 'Understanding JavaScript Closures',
      description: 'Deep dive into closures and how they work in JavaScript. Master this fundamental concept that every JS developer should understand.'
    },
    {
      id: 3,
      title: 'CSS Grid vs Flexbox',
      description: 'Compare two powerful layout systems in CSS and learn when to use each one. Discover the strengths and use cases for both approaches.'
    },
    {
      id: 4,
      title: 'Modern Web Development Tools',
      description: 'Explore the latest tools and frameworks that make web development faster and more efficient in 2024.'
    },
    {
      id: 5,
      title: 'Building REST APIs with Node.js',
      description: 'A complete guide to creating RESTful APIs using Node.js and Express. Learn best practices and common patterns.'
    },
    {
      id: 6,
      title: 'State Management in React',
      description: 'Learn different approaches to managing state in React applications, from useState to Context API and beyond.'
    }
  ])

  const addBlog = (blog) => {
    const newBlog = {
      ...blog,
      id: Date.now()
    }
    setBlogs([newBlog, ...blogs])
  }

  const getBlogById = (id) => {
    return blogs.find(blog => blog.id === parseInt(id))
  }

  return (
    <BlogContext.Provider value={{ blogs, addBlog, getBlogById }}>
      {children}
    </BlogContext.Provider>
  )
}