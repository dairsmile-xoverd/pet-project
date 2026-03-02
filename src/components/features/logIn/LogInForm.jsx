const LogIn = ({ firstName, firstNameError, password, passwordError }) => {
  const inputs = [
    {
      id: 'firstName',
      type: 'text',
      placeholder: 'Введите имя...',
      value: firstName,
      error: firstNameError,
      errorMessage: 'Введите имя',
    },
    {
      id: 'password',
      type: 'password',
      placeholder: 'Введите пароль...',
      value: password,
      error: passwordError,
      errorMessage: 'Введите пароль',
    },
  ]
  return <>{inputs.map((input) => {})}</>
}

export default LogIn
