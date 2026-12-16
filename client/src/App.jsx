import { BrowserRouter, Routes, Route } from 'react-router'
import Layout from './layouts/Layout'
import AuthLayout from './layouts/AuthLayout'
import ProtectedRoute from './components/ProtectedRoute'
import AdminRoute from './components/AdminRoute'
import NotFound from './components/NotFound'
import Placeholder from './pages/Placeholder'
import Login from "./pages/Login"
import Register from "./pages/Register"
import ChangePassword from './pages/ChangePassword'
import Browse from './pages/Browse'
import ListingDetails from './pages/ListingDetails'

const App = () => {
  return (
    <BrowserRouter>
      <Routes>
        <Route element={<Layout />}>
          <Route path="/" element={<Placeholder name="Home" />} />
          <Route path="/listings" element={<Browse />} />
          <Route path="/listings/:id" element={<ListingDetails />} />

          <Route element={<ProtectedRoute />}>
            <Route path="/listings/new" element={<Placeholder name="Create listing" />} />
            <Route path="/listings/:id/edit" element={<Placeholder name="Edit listing" />} />
            <Route path="/my-listings" element={<Placeholder name="My listings" />} />
            <Route path="/account/password" element={<ChangePassword />} />
            <Route path="/inbox" element={<Placeholder name="Inbox" />} />
            <Route path="/conversations/:conversationId" element={<Placeholder name="Conversation" />} />
          </Route>

          <Route element={<AdminRoute />}>
            <Route path="/admin" element={<Placeholder name="Admin review queue" />} />
          </Route>

          <Route path="*" element={<NotFound />} />
        </Route>

        <Route element={<AuthLayout />}>
          <Route path="/login" element={<Login />} />
          <Route path="/register" element={<Register />} />
        </Route>
      </Routes>
    </BrowserRouter>
  )
}

export default App