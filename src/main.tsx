import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import { JobForm } from './features/jobs/components/JobForm'
// import { JobTrackerApp } from './JobTrackerApp'
import { Login } from './features/auth/Login'

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    {/* <JobTrackerApp /> */}
    <Login />
    {/* <JobForm /> */}
  </StrictMode>,
)
