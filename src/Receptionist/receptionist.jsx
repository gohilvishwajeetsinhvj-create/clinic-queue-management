import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import axios from 'axios'

const BASE_URL = import.meta.env.VITE_API_URL
const LOGIN_URL = `${BASE_URL}/auth/login`

export default function Login() {
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [error, setError] = useState('')
  const navigate = useNavigate()

  const handleSubmit = async (event) => {
    event.preventDefault()
    setError('')

    try {
      const res = await axios.post(LOGIN_URL, { email, password })
      const token = res?.data?.token || res?.data?.accessToken
      const role = res?.data?.user?.role || res?.data?.role

      if (token) {
        localStorage.setItem('token', token)
        localStorage.setItem('auth_token', token)
      }

      if (role) {
        localStorage.setItem('role', role)
      }

      if (role === 'admin') navigate('/adminhome')
      if (role === 'doctor') navigate('/doctorhome')
      if (role === 'patient') navigate('/patienthome')
      if (role === 'receptionist') navigate('/receptionisthome')
    } catch (err) {
      setError('Invalid email or password')
    }
  }

  return (
    <div 
      className="min-vh-100 d-flex align-items-center justify-content-center"
      style={{
        background: 'radial-gradient(circle at top right, #e9f5ee, #ffffff)',
        fontFamily: "'Inter', sans-serif"
      }}
    >
      <div className="container">
        <div className="row justify-content-center">
          <div className="col-11 col-sm-9 col-md-7 col-lg-4">
            
            {/* Logo/Icon Section */}
            <div className="text-center mb-4">
               <div 
                className="bg-success d-inline-flex align-items-center justify-content-center rounded-circle shadow-sm"
                style={{ width: '60px', height: '60px' }}
               >
                 <i className="bi bi-shield-lock-fill text-white fs-3"></i>
               </div>
               <h2 className="fw-bold mt-3 text-dark">Welcome Back</h2>
               <p className="text-muted small">Please sign in to your account</p>
            </div>

            <div className="card border-0 shadow-lg p-3" style={{ borderRadius: '20px' }}>
              <div className="card-body">
                <form onSubmit={handleSubmit}>
                  
                  {/* Email Input */}
                  <div className="mb-3">
                    <label className="form-label small fw-semibold text-secondary">Email Address</label>
                    <div className="input-group">
                      <span className="input-group-text bg-light border-end-0">
                        <i className="bi bi-envelope text-muted"></i>
                      </span>
                      <input
                        type="email"
                        className="form-control bg-light border-start-0 ps-0"
                        placeholder="name@company.com"
                        value={email}
                        onChange={(event) => setEmail(event.target.value)}
                        style={{ boxShadow: 'none' }}
                        required
                      />
                    </div>
                  </div>

                  {/* Password Input */}
                  <div className="mb-4">
                    <div className="d-flex justify-content-between">
                      <label className="form-label small fw-semibold text-secondary">Password</label>
                    </div>
                    <div className="input-group">
                      <span className="input-group-text bg-light border-end-0">
                        <i className="bi bi-lock text-muted"></i>
                      </span>
                      <input
                        type="password"
                        className="form-control bg-light border-start-0 ps-0"
                        placeholder="••••••••"
                        value={password}
                        onChange={(event) => setPassword(event.target.value)}
                        style={{ boxShadow: 'none' }}
                        required
                      />
                    </div>
                  </div>

                  {error && (
                    <div className="alert alert-danger border-0 py-2 small d-flex align-items-center" role="alert">
                      <i className="bi bi-exclamation-triangle-fill me-2"></i>
                      {error}
                    </div>
                  )}

                  <button
                    type="submit"
                    className="btn btn-success w-100 py-2 fw-bold shadow-sm transition-all"
                    style={{ 
                      borderRadius: '12px',
                      background: 'linear-gradient(45deg, #198754, #20c997)',
                      border: 'none'
                    }}
                  >
                    Login to Dashboard
                  </button>
                </form>
              </div>
            </div>

            <p className="text-center mt-4 text-muted small">
              Don't have an account? <span className="text-success fw-bold cursor-pointer" style={{cursor: 'pointer'}}>Contact Admin</span>
            </p>

          </div>
        </div>
      </div>
    </div>
  )
}