import 'bootstrap/dist/css/bootstrap.min.css'
import 'bootstrap/dist/js/bootstrap.bundle.min.js'
import './App.css'
import { useEffect, useState } from 'react'
import UserContext from 'context/UserContext'
import Routes from 'components/Routes/AppRoutes '
import AppRoutes from 'components/Routes/AppRoutes '

const API_URL = 'http://localhost:3000'

const apiRequest = async (url, options = {}) => {
  const response = await fetch(API_URL + url, { ...options })
  if (!response.ok) {
    throw new Error('API error')
  }

  return response.json()
}

function App() {
  const [user, setUser] = useState({})
  const [getUser, setGetUser] = useState({})

  const [authorized, setAuthorized] = useState(false)

  useEffect(() => {
    const idCurrentUser = localStorage.getItem('userId')
console.log(`/users/${idCurrentUser}`)
    if (!idCurrentUser) return

    const fetchCurrentUser = async () => {
      try {
        const fetchUserById = await apiRequest(`/users/${idCurrentUser}`)

        setUser(fetchUserById)
        setAuthorized(true)
      } catch (error) {
        alert(`Ошибка при получении пользователя: ${error.message}`)
        localStorage.removeItem('userId')
        setAuthorized(false)
      }
    }

    fetchCurrentUser()
  }, [])

  return (
    <div className="container mt-5 position-relative">
      <UserContext.Provider
        value={{
          authorized,
          setAuthorized: setAuthorized,
          user: user,
          setUser: setUser,
          getUser: getUser,
          setGetUser: setGetUser,
          apiRequest: apiRequest,
        }}
      >
        <AppRoutes />

      </UserContext.Provider>
    </div>
  )
}

export default App
