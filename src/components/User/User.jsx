import { RiAccountCircleFill } from 'react-icons/ri'
import styles from './User.module.css'
import { Link, Route, Routes, useNavigate } from 'react-router-dom'
import Exit from 'components/Exit'
import { useContext, useState } from 'react'
import UserContext from 'context/UserContext'

const User = () => {
  const { user, setAuthorized } = useContext(UserContext)
  const [showModal, setShowModal] = useState(false)
  const navigate = useNavigate()

  const handleLogout = () => {
    localStorage.removeItem('userId')
    setAuthorized(false)
    navigate('..', { relative: 'route' })
  }

  return (
    <div className=''>
      <div className="btn-group dropstart">
        <button
          className="btn p-0 border-0 bg-transparent"
          data-bs-toggle="dropdown"
          type="button"
          aria-expanded="false"
        >
          <RiAccountCircleFill size={80} className={styles.profileIcon} />
        </button>
        <ul className="dropdown-menu">
          {!!user.login && (
            <>
              <li className={`dropdown-item`}>{user.login}</li>{' '}
              <hr className="dropdown-divider" />
            </>
          )}

          <li>
            <Link
              className={`${styles.dropdownItem} dropdown-item`}
              to="profile"
            >
              Профиль
            </Link>
          </li>
          <li>
            <button
              className={`${styles.dropdownItem} dropdown-item`}
              onClick={() => setShowModal(true)}
            >
              Выйти
            </button>
          </li>
          <li>
            <hr className="dropdown-divider" />
          </li>
          <li>
            <Link
              className={`${styles.dropdownItem} dropdown-item`}
              to="settings"
            >
              Настройки
            </Link>
          </li>
        </ul>
      </div>
      <Exit
        show={showModal}
        handleClose={() => setShowModal(false)}
        handleLogout={() => handleLogout()}
      />
    </div>
  )
}

export default User
