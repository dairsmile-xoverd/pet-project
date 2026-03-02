import { useState, useContext } from 'react'
import { VscTriangleLeft } from 'react-icons/vsc'
import { v4 as uuidv4 } from 'uuid'
import Input from '../../ui/Input/Input'
import styles from './RegistrationForm.module.css'
import UserContext from 'context/UserContext'
import Button from 'components/ui/Button/Button'
import { useNavigate } from 'react-router-dom'

function RegistrationForm() {
  const [isRegistering, setIsRegistering] = useState(false)
  const [isLoging, setIsLoging] = useState(false)
  const { user, setUser, setAuthorized, setGetUser, apiRequest } =
    useContext(UserContext)
  const navigate = useNavigate()

  const [enteredUserData, setEnteredUserData] = useState({
    login: '',
    email: '',
    password: '',
  })

  const [error, setError] = useState({
    loginError: false,
    emailError: false,
    passwordError: false,
  })

  const addUser = async (event) => {
    event.preventDefault()
    // Проверка данных на валидность
    const newErrors = {
      emailError: !isValidEmail(enteredUserData.email),
      passwordError: enteredUserData.password === '',
    }

    const hasError = Object.values(newErrors).some(Boolean)

    if (hasError) {
      setError(newErrors)
      return
    }

    if (await checkUserExists()) {
      alert('Пользователь с таким email уже существует')
      return
    }

    // Добавление нового пользователя
    try {
      const createdUser = await apiRequest('/users', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(enteredUserData),
      })

      localStorage.setItem('userId', createdUser.id)

      navigate('..', { relative: 'route' })
    } catch (error) {
      console.log('Registration error:', error.message)
    }
  }

  async function checkUserExists() {
    const userExists = await apiRequest(`/users?email=${enteredUserData.email}`)
    return userExists.length
  }

  const authorization = async () => {
    if (!isLoging) {
      setIsLoging(true)
      return
    }

    const newErrors = {
      loginError: enteredUserData.login === '',
      passwordError: enteredUserData.password === '',
    }

    const hasError = Object.values(newErrors).some(Boolean)

    if (hasError) {
      setError(newErrors)
      return
    }

    try {
      const fetchUsers = await apiRequest(`/users`)

      const currentUser = fetchUsers.find(
        (user) =>
          (user.login === enteredUserData.login ||
            user.email === enteredUserData.login) &&
          user.password === enteredUserData.password
      )

      if (!currentUser) {
        alert('Такого пользователя не существует')
        return
      }

      localStorage.setItem('userId', currentUser.id)
      setUser(currentUser)
      setAuthorized(true)
      navigate('..', { relative: 'route' })
    } catch (error) {}
  }

  const back = (event) => {
    event.preventDefault()
    if (isLoging) {
      console.log(1)
      setIsLoging(!isLoging)
      setEnteredUserData({ login: '', email: '', password: '' })
      setIsRegistering(false)
      setError({})
    }
  }

  const isValidEmail = (email) => {
    return email !== '' || /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)
  }

  const handleChangeInput = (field, value) => {
    const updatedEnteredUserData = { ...enteredUserData, [field]: value.trim() }
    setEnteredUserData(updatedEnteredUserData)
    setIsRegistering(
      Boolean(
        updatedEnteredUserData.email?.length ||
        updatedEnteredUserData.password?.length
      )
    )

    if (field === 'login' && value) setError({ ...error, loginError: false })
    if (field === 'email' && value) setError({ ...error, emailError: false })
    if (field === 'password' && value)
      setError({ ...error, passwordError: false })
  }

  const inputs = [
    {
      id: 'login',
      type: 'text',
      placeholder: 'Введите логин или email',
      value: enteredUserData.login,
      error: error.loginError,
      errorMessage: 'Введите имя',
    },
    {
      id: 'email',
      type: 'email',
      placeholder: 'Введите email...',
      value: enteredUserData.email,
      error: error.emailError,
      errorMessage: 'Введите email',
    },
    {
      id: 'password',
      type: 'password',
      placeholder: 'Введите пароль...',
      value: enteredUserData.password,
      error: error.passwordError,
      errorMessage: 'Введите пароль',
    },
  ]

  const newInputs = inputs.filter((input) =>
    isLoging
      ? input.id === 'login' || input.id === 'password'
      : input.id === 'email' || input.id === 'password'
  )

  function onClear(field) {
    const clearedEnteredUserData = { ...enteredUserData, [field]: '' }
    setEnteredUserData(clearedEnteredUserData)
    setIsRegistering(
      Boolean(
        clearedEnteredUserData.email?.length ||
        clearedEnteredUserData.password?.length
      )
    )
  }

  return (
    <form
      className={`${styles.form} my-5`}
      onSubmit={(event) => (isLoging ? back(event) : addUser(event))}
    >
      {newInputs.map((input) => (
        <Input
          key={input.id}
          {...input}
          onClear={onClear}
          onChange={(e) => handleChangeInput(input.id, e.target.value)}
        />
      ))}

      <div className="d-grid gap-5 d-md-flex flex-nowrap justify-content-md-center">
        <div
          className={`${styles.registrationButton} ${isRegistering ? styles.registrationButtonShiftRight : ''} ${isLoging ? styles.backButtonLeft : ''}`}
        >
          <Button
            type="submit"
            className={`${styles.widthButton} ${isLoging ? styles.newWidthButton : ''}`}
          >
            {!isLoging ? 'Зарегистрироваться' : <VscTriangleLeft size={20} />}
          </Button>
        </div>
        <div
          className={`${styles.loginButton} ${isRegistering && !isLoging ? styles.loginButtonFade : ''} ${isLoging ? styles.loginButtonShiftLeft : ''}`}
        >
          <Button
            type="button"
            className="border bg-light hide"
            onClick={() => authorization()}
          >
            Войти
          </Button>
        </div>
      </div>
    </form>
  )
}

export default RegistrationForm
