import { NavLink } from 'react-router-dom'

const Menu = () => {
  return (
    <div className="">
      <nav className="navbar navbar-expand-xl navbar-dark bg-dark">
        <div className="container-fluid">
          <div className="collapse navbar-collapse show" id="navbarDark">
            <ul className="navbar-nav me-auto mb-2 mb-xl-0">
              <li className="nav-item">
                <NavLink to="." className="nav-link" aria-current="page">
                  Главная
                </NavLink>
              </li>

              <li className="nav-item">
                <NavLink to="find-friends" className="nav-link" aria-current="page">
                  Найти друзей
                </NavLink>
              </li>

              <li className="nav-item">
                <NavLink to="about" className="nav-link">
                  О нас
                </NavLink>
              </li>

              <li className="nav-item">
                <NavLink
                  to="contacts"
                  className="nav-link"
                  tabIndex="-1"
                  aria-disabled="true"
                >
                  Контакты
                </NavLink>
              </li>
            </ul>

            <form className="d-flex">
              <input
                className="form-control me-2"
                type="search"
                placeholder="Search"
                aria-label="Search"
              />
              <button className="btn btn-outline-light" type="submit">
                Search
              </button>
            </form>
          </div>
        </div>
      </nav>
    </div>
  )
}

export default Menu
