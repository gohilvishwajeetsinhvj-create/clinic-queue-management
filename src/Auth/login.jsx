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
        background: 'linear-gradient(135deg, #f5f7fa 0%, #c3cfe2 100%)',
        padding: '20px' 
      }}
    >
      <div className="container">
        <div className="row justify-content-center">
          <div className="col-12 col-sm-10 col-md-8 col-lg-5">
            <div className="card border-0 shadow-lg rounded-4 overflow-hidden">
              <div className="card-header bg-success text-white text-center py-4 border-0">
                <h3 className="fw-bold mb-0">Clinic Queue Management Login</h3>
                <p className="small mb-0 opacity-75">Enter your credentials to continue</p>
              </div>
              
              <div className="card-body p-4 p-md-5">
                <form onSubmit={handleSubmit}>
                  {/* Floating Email Input */}
                  <div className="form-floating mb-3">
                    <input
                      type="email"
                      className="form-control"
                      id="floatingEmail"
                      placeholder="name@example.com"
                      value={email}
                      onChange={(event) => setEmail(event.target.value)}
                      required
                    />
                    <label htmlFor="floatingEmail">Email address</label>
                  </div>

                  {/* Floating Password Input */}
                  <div className="form-floating mb-4">
                    <input
                      type="password"
                      className="form-control"
                      id="floatingPassword"
                      placeholder="Password"
                      value={password}
                      onChange={(event) => setPassword(event.target.value)}
                      required
                    />
                    <label htmlFor="floatingPassword">Password</label>
                  </div>

                  {error && (
                    <div className="alert alert-danger d-flex align-items-center py-2" role="alert">
                      <small className="fw-medium">{error}</small>
                    </div>
                  )}

                  <button
                    type="submit"
                    className="btn btn-success btn-lg w-100 fw-bold shadow-sm transition-all"
                    style={{ borderRadius: '10px' }}
                  >
                    Sign In
                  </button>
                </form>
              </div>

              <div className="card-footer bg-white border-0 text-center pb-4">
                <p className="text-muted small mb-0">
                  Secure access for authorized personnel only
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}