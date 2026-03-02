import About from 'components/About/About'
import Exit from 'components/Exit'
import RegistrationForm from 'components/features/registration/RegistrationForm'
import FindFriends from 'components/FindFriends/FindFriends'
import UserProfile from 'components/FindFriends/UserProfile'
import Home from 'components/Home/Home'
import MainLayout from 'components/MainLayout'
import Profile from 'components/User/Profile'
import { Route, Routes } from 'react-router-dom'

const AppRoutes  = () => {
  return (
    <Routes>
      <Route path="/" element={<MainLayout />}>
        <Route index element={<Home />} />
        <Route path="about" element={<About />} />
        <Route path="contacts" element={<About />} />
        <Route path="authorization" element={<RegistrationForm />} />
        <Route path="profile" element={<Profile />} />
        <Route path="settings" element={<Profile />} />
        <Route path="find-friends" element={<FindFriends />} />
        <Route path="find-friends/:userId" element={<UserProfile />} />
      </Route>

      <Route path="exit" element={<Exit />} />
    </Routes>
  )
}

export default AppRoutes 
