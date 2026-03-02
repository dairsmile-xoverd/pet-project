import UserContext from 'context/UserContext'
import { useContext, useEffect, useState } from 'react'
import { useParams } from 'react-router-dom'

const UserProfile = () => {
  const { apiRequest } = useContext(UserContext)
  const params = useParams()
  const [user, setUser] = useState({})

  useEffect(() => {
    const fetchUserData = async () => {
      const response = await apiRequest(`/users/${params.userId}`)
      setUser(response)
    }
    fetchUserData()
  }, [])
    
    return (
    <>
      <h1>Profile</h1>
      <>{user.id + user.login}</>
    </>
  )
}

export default UserProfile
