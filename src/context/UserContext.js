import { createContext } from 'react'

const UserContext = createContext({
  authorized: false,
  setAuthorized: () => {},
  user: '',
  setUser: () => {},
  getUser: () => {},
  setGetUser: () => {},
  apiRequest: () => {},
})

export default UserContext
