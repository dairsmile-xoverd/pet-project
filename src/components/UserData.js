import { useEffect, useState } from 'react'

function UserData() {
  const [count, setCount] = useState(0)

  useEffect(() => {
    async function fetchUserData() {
      const response = await fetch(
        'https://jsonplaceholder.typicode.com/todos/1'
      )
      const data = await response.json()
      console.log(data)
    }
  }, [count])

  return (
    <div>
      <button onClick={() => setCount(count + 1)}>{count}</button>
    </div>
  )
}

export default UserData
