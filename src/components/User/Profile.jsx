import { useContext, useEffect, useRef, useState } from 'react'
import { RiAccountCircleFill } from 'react-icons/ri'
import styles from './Profile.module.css'
import Input from 'components/ui/Input/Input'
import Button from 'components/ui/Button/Button'
import UserContext from 'context/UserContext'

const CURRENT_DATE = new Date().toLocaleString('ru-RU')

const Profile = () => {
  const { user, setUser, authorized, apiRequest } = useContext(UserContext)
  const [newUserData, setNewUserData] = useState({ ...user })
  const [showToast, setShowToast] = useState(false)
  const [error, setError] = useState({
    emailError: false,
    passwordError: false,
  })
  const fileInputRef = useRef(null)
  const [image, setImage] = useState(null)
  useEffect(() => {
    if (Object.keys(user).length) {
      setNewUserData(user)
    }
  }, [user])

  const inputs = [
    {
      id: 'login',
      type: 'text',
      placeholder: 'Введите имя...',
      value: newUserData.login || '',
    },
    {
      id: 'email',
      type: 'email',
      placeholder: 'Введите email...',
      value: newUserData.email || '',
      error: error.emailError,
      errorMessage: 'Введите email',
    },
    {
      id: 'password',
      type: 'password',
      placeholder: 'Введите пароль...',
      value: newUserData.password || '',
      error: error.passwordError,
      errorMessage: 'Введите пароль',
    },
  ]

  const isValidEmail = (email) => {
    return email !== '' || /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)
  }

  const handleChangeInput = (field, value) => {
    setNewUserData({ ...newUserData, [field]: value.trim() })
    if (field === 'email' && value) setError({ ...error, emailError: false })
    if (field === 'password' && value)
      setError({ ...error, passwordError: false })
  }

  const saveUserData = async (event) => {
    event.preventDefault()

    const newErrors = {
      emailError: !isValidEmail(newUserData.email),
      passwordError: newUserData.password === '',
    }

    const hasError = Object.values(newErrors).some(Boolean)

    if (hasError) {
      setError(newErrors)
      return
    }
    dasdaqq
    const idCurrentUser = localStorage.getItem('userId')

    if (!idCurrentUser) return

    try {
      await apiRequest(`/users/${idCurrentUser}`, {
        method: 'PUT',
        headers: { 'Contet-Type': 'application/json' },
        body: JSON.stringify(newUserData),
      })
    } catch (error) {}

    setUser({ ...newUserData })

    setShowToast(true)
    setTimeout(() => setShowToast(false), 6000)
  }

  const handleClick = () => {
    fileInputRef.current.click()
  }

  console.log(image)
  const handleFileChange = (e) => {
    const file = e.target.files[0]
    if (file) {
      const reader = new FileReader()
      console.log(file)
      console.log(reader)
      reader.onload = () => {
        setImage(reader.result)
      }
    }
  }

  return (
    <>
      <form className={`${styles.form} my-5`} onSubmit={saveUserData}>
        <input
          type="file"
          ref={fileInputRef}
          onChange={handleFileChange}
          accept="image/*"
          style={{ display: 'none' }}
        />

        <div onClick={handleClick} className={styles.profileIcon}>
          <RiAccountCircleFill size={80} />
        </div>

        {inputs.map((input) => (
          <Input
            key={input.id}
            {...input}
            onChange={(e) => handleChangeInput(input.id, e.target.value)}
          />
        ))}

        <div className="d-grid gap-5 d-md-flex flex-nowrap justify-content-md-center">
          <Button type="submit" id="liveToastBtn">
            Сохранить
          </Button>
        </div>
      </form>

      {showToast && (
        <div
          className="position-fixed bottom-0 end-0 p-3"
          style={{ zIndex: 11 }}
        >
          <div
            id="liveToast"
            className="toast show"
            role="alert"
            aria-live="assertive"
            aria-atomic="true"
          >
            <div className="toast-header">
              <strong className="me-auto">Данные</strong>
              <small>{CURRENT_DATE}</small>
              <button
                type="button"
                className="btn-close"
                data-bs-dismiss="toast"
                aria-label="Close"
                onClick={() => setShowToast(false)}
              ></button>
            </div>
            <div className="toast-body">Данные изменены</div>
          </div>
        </div>
      )}
    </>
  )
}

export default Profile
