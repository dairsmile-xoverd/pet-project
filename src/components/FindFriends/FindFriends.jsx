import UserCard from 'components/features/users/UserCard'
import UserContext from 'context/UserContext'
import { useContext, useEffect, useState } from 'react'
import styles from './FindFriends.module.css'

const FindFriends = () => {
  const { apiRequest, authorized } = useContext(UserContext)
  const [allUsers, setAllUsers] = useState([])
  const idCurrentUser = localStorage.getItem('userId')

  useEffect(() => {
    try {
      const fetchAllUsers = async () => {
        const allUsers = await apiRequest(`/users`)
        const allUsersWithoutMe = allUsers.filter(
          (user) => user.id !== idCurrentUser
        )
        if (allUsersWithoutMe.length) {
          
          setAllUsers(allUsersWithoutMe)
        }
      }

      fetchAllUsers()
    } catch (error) {}
  }, [])

  if (authorized) {
    return (
      <div className={styles.usersGrid}>
        {allUsers.map((user) => (
          <UserCard key={user.id} user={user} />
        ))}
      </div>
    )
  }
}
export default FindFriends
