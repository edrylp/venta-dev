import { BrowserRouter, Routes, Route } from 'react-router'
import Layout from './components/Layout'

const App = () => {
  return (
    <BrowserRouter>
      <Routes>
        <Route element={<Layout />}>
          <Route path="/" element={<div>Home (placeholder)</div>} />
        </Route>
      </Routes>
    </BrowserRouter>
  )
}

export default App