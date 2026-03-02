import styles from './UserCard.module.css'
import { RiDeleteBin2Line } from 'react-icons/ri'
import { RiAccountCircleFill } from 'react-icons/ri'
import { useContext } from 'react'
import UserContext from 'context/UserContext'
import { NavLink, useNavigate } from 'react-router-dom'

function UserCard({ user }) {

  const navigate = useNavigate()
  
  const handleProfileClick = () => {
    console.log('Profile')
  }
  const handleCardClick = (e) => {
    navigate(user.id, { relative: 'path' })
  }

  return (
    <div className={styles.userCard} onClick={handleCardClick}>
      <button
        type="button"
        className={styles.profileIcon}
        onClick={(e) => {
          e.stopPropagation()
          handleProfileClick(e)
        }}
      >
        <RiAccountCircleFill size={80} />
      </button>

      <h2 className={styles.login}>
        {Boolean(user.login) ? user.login : user.email}
      </h2>

      {/* <RiDeleteBin2Line
          title="Удалить аккаунт"
          className={styles.closeButton}
          onClick={() => {}}
        /> */}
    </div>
  )
}

export default UserCard
