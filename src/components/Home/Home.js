import { useContext, useEffect } from 'react'
import RegistrationForm from '../features/registration/RegistrationForm'
import UserContext from 'context/UserContext'
import UserCard from 'components/features/users/UserCard'

function Home() {
  const { user, setUser } = useContext(UserContext)

  const deleteUserCard = () => {
    setUser({})
  }

  return (
    <div>
      <UserContext.Provider
        value={{ user, setUser, deleteUserCard }}
      ></UserContext.Provider>
    </div>
  )
}

export default Home
