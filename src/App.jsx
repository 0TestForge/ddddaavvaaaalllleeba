import { BrowserRouter, Routes, Route } from 'react-router-dom'
import { BlogProvider } from './context/BlogContext'
import HomePage from './pages/HomePage'
import BlogDetail from './pages/BlogDetail'
import CreateBlog from './pages/CreateBlog'
import './App.css'

function App() {
  return (
    <BlogProvider>
      <BrowserRouter>
        <div className="app">
          <Routes>
            <Route path="/" element={<HomePage />} />
            <Route path="/blog/:id" element={<BlogDetail />} />
            <Route path="/create" element={<CreateBlog />} />
          </Routes>
        </div>
      </BrowserRouter>
    </BlogProvider>
  )
}

export default App