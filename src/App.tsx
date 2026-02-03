import { Routes, Route, Navigate } from 'react-router-dom'
import './App.css'
import Layout from './Layout'
import LandingPage from './LandingPage'
import LoginPage from './LoginPage'
import PatientCareBoardPage from './PatientCareBoardPage'
import TherapistCareBoardPage from './TherapistCareBoardPage'
import ExercisePage from './ExercisePage'
import RoleDashboardPage from './RoleDashboardPage'
import SolutionsPage from './SolutionsPage'
import WhoWeServePage from './WhoWeServePage'
import ValuePage from './ValuePage'
import InsightsPage from './InsightsPage'
import AboutPage from './AboutPage'

function App() {
  return (
    <Layout>
      <Routes>
        <Route path="/" element={<LandingPage />} />
        <Route path="/login" element={<LoginPage />} />
        <Route path="/dashboard" element={<RoleDashboardPage />} />
        <Route path="/patient-care-board" element={<PatientCareBoardPage />} />
        <Route path="/therapist-care-board" element={<TherapistCareBoardPage />} />
        <Route path="/exercise/:taskId" element={<ExercisePage />} />
        <Route path="/solutions" element={<SolutionsPage />} />
        <Route path="/who-we-serve" element={<WhoWeServePage />} />
        <Route path="/value" element={<ValuePage />} />
        <Route path="/insights" element={<InsightsPage />} />
        <Route path="/about" element={<AboutPage />} />
        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>
    </Layout>
  )
}

export default App
