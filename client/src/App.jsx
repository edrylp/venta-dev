import { BrowserRouter, Routes, Route } from 'react-router'
import Layout from './components/Layout'
import ProtectedRoute from './components/ProtectedRoute'
import AdminRoute from './components/AdminRoute'
import NotFound from './components/NotFound'
import Placeholder from './pages/Placeholder'

const App = () => {
  return (
    <BrowserRouter>
      <Routes>
        <Route element={<Layout />}>
          <Route path="/" element={<Placeholder name="Home" />} />
          <Route path="/listings" element={<Placeholder name="Browse" />} />
          <Route path="/listings/:id" element={<Placeholder name="Listing details" />} />
          <Route path="/login" element={<Placeholder name="Login" />} />
          <Route path="/register" element={<Placeholder name="Register" />} />

          <Route element={<ProtectedRoute />}>
            <Route path="/listings/new" element={<Placeholder name="Create listing" />} />
            <Route path="/listings/:id/edit" element={<Placeholder name="Edit listing" />} />
            <Route path="/my-listings" element={<Placeholder name="My listings" />} />
            <Route path="/account/password" element={<Placeholder name="Change password" />} />
            <Route path="/inbox" element={<Placeholder name="Inbox" />} />
            <Route path="/conversations/:conversationId" element={<Placeholder name="Conversation" />} />
          </Route>

          <Route element={<AdminRoute />}>
            <Route path="/admin" element={<Placeholder name="Admin review queue" />} />
          </Route>

          <Route path="*" element={<NotFound />} />
        </Route>
      </Routes>
    </BrowserRouter>
  )
}

export default App