import { useEffect, useState } from 'react'
import Post from './Post'

const API_URL = 'https://jsonplaceholder.typicode.com/posts'

function Posts() {
  const [posts, setPosts] = useState([])
  const [error, setError] = useState('')
  const [isLoading, setLoading] = useState(true)

  /*
  useEffect(() => {
    fetch(API_URL)
      .then((response) => {
        if (!response.ok) throw new Error(`Ошибка HTTP ${response.status}`)
        return response.json()
      })
      .then((data) => setPosts(data))
      .catch((error) => setError(error.message))
      .finally(() => {
        setLoading(false)
      })
  }, [])
  */

  useEffect(() => {
    ;(async function fetchData() {
      try {
        const res = await fetch(API_URL)
        const data = await res.json()
        setPosts(data)
      } catch (error) {
        setError(error.message)
      }
      setLoading(false)
    })()
  }, [])

  if (error) {
    return <h1>Error: {error}</h1>
  }

  return (
    <>
      <h1>Posts</h1>
      <hr />
      {isLoading ? (
        <h1>Loading...</h1>
      ) : (
        posts.map((item) => (
          <Post key={item.id} {...item} isLoading={isLoading} />
        ))
      )}
    </>
  )
}

export default Posts
