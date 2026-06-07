import { createRoot } from 'react-dom/client'
import './index.css'
import { BrowserRouter, Route, Routes } from 'react-router'
import CreateQuestionPage from './pages/CreateQuestionPage.jsx'
import ListQuestionPage from './pages/ListQuestionPage.jsx'
import QuestionPage from './pages/QuestionPage.jsx'
import QuestionSuccessPage from './pages/QuestionSuccessPage.jsx'
import LandingPage from './pages/LandingPage.jsx'
import ProtectedRoute from './components/ProtectedRoute.jsx'
import LoginPage from './pages/LoginPage.jsx'
import { AuthProvider } from './context/AuthProvider.jsx'
import RegisterPage from './pages/RegisterPage.jsx'
import QuestionResultPage from './pages/QuestionResultPage.jsx'

createRoot(document.getElementById('root')).render(
  <BrowserRouter>
    <AuthProvider>
      <Routes>
        <Route path='/' element={<LandingPage />} />
        <Route path='/login' element={<LoginPage />} />
        <Route
          path="/register"
          element={<RegisterPage/>}
        />

        <Route
          path='/questions/list'
          element={
            <ProtectedRoute>
              <ListQuestionPage />
            </ProtectedRoute>
          }
        />

        <Route
          path='/questions/create'
          element={
            <ProtectedRoute>
              <CreateQuestionPage />
            </ProtectedRoute>
          }
        />
  
          <Route
          path="/questions/:id/result"
          element={
            <ProtectedRoute>
              <QuestionResultPage />
            </ProtectedRoute>
          }
        />

        <Route
          path="/questions/:id"
          element={<QuestionPage />}
        />

        <Route
          path="/questions/success"
          element={<QuestionSuccessPage />}
        />
      </Routes>
    </AuthProvider>
  </BrowserRouter>
);