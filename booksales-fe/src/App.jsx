import { BrowserRouter, Routes, Route } from 'react-router-dom'
import Home from './pages/public/index.jsx'
import PublicLayout from './layouts/public.jsx'
import Books from './pages/public/books/index.jsx'
import Login from './pages/auth/login.jsx'
import Register from './pages/auth/register.jsx'
import AdminLayout from './layouts/admin.jsx'
import Dashboard from './pages/admin/index.jsx'
import AdminBooks from './pages/admin/books/index.jsx'
import BooksCreate from './pages/admin/books/create.jsx'
import AdminGenres from './pages/admin/genres/index.jsx'
import AdminAuthors from './pages/admin/authors/index.jsx'
import ShowBook from './pages/public/books/show.jsx'

function App() {
  return (
    <>
      <BrowserRouter>
        <Routes>

          <Route element={<PublicLayout />}>
            <Route index element={<Home />} />
            <Route path='books'>
              <Route index element={<Books />} />
              <Route path=':id' element={<ShowBook />} />
            </Route>
          </Route>

          {/* Auth */}
          <Route path='login' element={<Login />} />
          <Route path='register' element={<Register />} />

          <Route path='admin' element={<AdminLayout />}>
            <Route index element={<Dashboard />} />
            <Route path='genres' element={<AdminGenres />} />
            <Route path='authors' element={<AdminAuthors />} />

            <Route path='books'>
              <Route index element={<AdminBooks />} />
              <Route path='create' element={<BooksCreate />} />
            </Route>

          </Route>

        </Routes>
      </BrowserRouter>
    </>
  )
}

export default App
