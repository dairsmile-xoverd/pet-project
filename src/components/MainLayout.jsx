import { NavLink, Outlet } from 'react-router-dom'
import Menu from './Menu/Menu'
import User from './User/User'
import UserContext from 'context/UserContext'
import { useContext } from 'react'
import styles from './MainLayout.module.css'
import Footer from './Footer/Footer'

const MainLayout = () => {
  const { authorized, user } = useContext(UserContext)

  return (
    <div className={styles.mainLayout}>
      <Menu />
      <div className={styles.user}>
        {authorized ? (
          <User type="button" className="btn btn-outline-info" />
        ) : (
          <div className="authorizedButton">
            <NavLink to="authorization" className="nav-link">
              Авторизоваться
            </NavLink>
          </div>
        )}
      </div>
      <div className={styles.outlet}>
        <Outlet />
      </div>
      <Footer />
    </div>
  )
}

export default MainLayout
