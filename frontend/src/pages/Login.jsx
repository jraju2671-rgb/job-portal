import React, { useState } from 'react'
import { useAuth } from '../contexts/AuthContext'
import { useNavigate, Link } from 'react-router-dom'
import './login.css'

const Login = () => {
  const [formData, setFormData] = useState({
    username: '',
    password: ''
  })
  const [isRegister, setIsRegister] = useState(false)
  const [registerData, setRegisterData] = useState({
    username: '',
    email: '',
    password: '',
    first_name: '',
    last_name: '',
    role: 'jobseeker',
    phone: '',
    location: ''
  })
  const [error, setError] = useState('')
  const { login, register } = useAuth()
  const navigate = useNavigate()

  const handleLogin = async (e) => {
    e.preventDefault()
    try {
      await login(formData)
      navigate('/dashboard')
    } catch (err) {
      const message = err.response?.data ? JSON.stringify(err.response.data) : 'Invalid credentials';
      setError(message);
    }
  }

  const handleRegister = async (e) => {
    e.preventDefault()
    try {
      await register(registerData)
      setIsRegister(false)
      setError('Registration successful! Please login.')
    } catch (err) {
      const message = err.response?.data ? JSON.stringify(err.response.data) : 'Registration failed';
      setError(message);
    }
  }

  const handleInputChange = (e, isLogin = true) => {
    const { name, value } = e.target
    if (isLogin) {
      setFormData({ ...formData, [name]: value })
    } else {
      setRegisterData({ ...registerData, [name]: value })
    }
  }

  return (
    <div> 
        <h1 className='head'>{isRegister ? 'Register' : 'Login'}</h1> 
        <div className="container">
          {error && <p style={{color: 'red'}}>{error}</p>}
          {!isRegister ? (
            <form className='login-form' onSubmit={handleLogin}>
                <label htmlFor='username'>Username:</label>
                <input 
                  type='text' 
                  id='username' 
                  name='username' 
                  value={formData.username}
                  onChange={(e) => handleInputChange(e)}
                  required 
                />
                <label htmlFor='password'>Password:</label>
                <input 
                  type='password' 
                  id='password' 
                  name='password' 
                  value={formData.password}
                  onChange={(e) => handleInputChange(e)}
                  required 
                />
                <button type='submit'>Login</button>
                <p>Don't have an account? <button type='button' onClick={() => setIsRegister(true)}>Register</button></p>
            </form>
          ) : (
            <form className='login-form' onSubmit={handleRegister}>
                <label htmlFor='username'>Username:</label>
                <input 
                  type='text' 
                  id='username' 
                  name='username' 
                  value={registerData.username}
                  onChange={(e) => handleInputChange(e, false)}
                  required 
                />
                <label htmlFor='email'>Email:</label>
                <input 
                  type='email' 
                  id='email' 
                  name='email' 
                  value={registerData.email}
                  onChange={(e) => handleInputChange(e, false)}
                  required 
                />
                <label htmlFor='password'>Password:</label>
                <input 
                  type='password' 
                  id='password' 
                  name='password' 
                  value={registerData.password}
                  onChange={(e) => handleInputChange(e, false)}
                  required 
                />
                <label htmlFor='first_name'>First Name:</label>
                <input 
                  type='text' 
                  id='first_name' 
                  name='first_name' 
                  value={registerData.first_name}
                  onChange={(e) => handleInputChange(e, false)}
                />
                <label htmlFor='last_name'>Last Name:</label>
                <input 
                  type='text' 
                  id='last_name' 
                  name='last_name' 
                  value={registerData.last_name}
                  onChange={(e) => handleInputChange(e, false)}
                />
                <label htmlFor='role'>Role:</label>
                <select 
                  id='role' 
                  name='role' 
                  value={registerData.role}
                  onChange={(e) => handleInputChange(e, false)}
                >
                  <option value='jobseeker'>Job Seeker</option>
                  <option value='employer'>Employer</option>
                </select>
                <label htmlFor='phone'>Phone:</label>
                <input 
                  type='text' 
                  id='phone' 
                  name='phone' 
                  value={registerData.phone}
                  onChange={(e) => handleInputChange(e, false)}
                />
                <label htmlFor='location'>Location:</label>
                <input 
                  type='text' 
                  id='location' 
                  name='location' 
                  value={registerData.location}
                  onChange={(e) => handleInputChange(e, false)}
                />
                <button type='submit'>Register</button>
                <p>Already have an account? <button type='button' onClick={() => setIsRegister(false)}>Login</button></p>
            </form>
          )}
        </div>
    </div>
  )
}

export default Login