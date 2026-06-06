import { createRoot } from 'react-dom/client'
import './index.css'
import App from './pages/LandingPage.jsx'
import { BrowserRouter, Route, Routes } from 'react-router'
import CreateQuestionPage from './pages/CreateQuestionPage.jsx'
import ListQuestionPage from './pages/ListQuestionPage.jsx'
import QuestionPage from './pages/QuestionPage.jsx'
import QuestionSuccessPage from './pages/QuestionSuccessPage.jsx'
import LandingPage from './pages/LandingPage.jsx'

createRoot(document.getElementById('root')).render(
  <BrowserRouter>
    <Routes>
      <Route path='/' element={<LandingPage />} />
      <Route path='/questions/list' element={<ListQuestionPage />} />
      <Route path='/questions/create' element={<CreateQuestionPage />} />
      <Route path="/questions/:id" element={<QuestionPage />} />
      <Route
        path="/questions/success"
        element={<QuestionSuccessPage />}
      />
    </Routes>
  </BrowserRouter>
)
