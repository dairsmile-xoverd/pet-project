import './Post.css'

function Post({ id, userId, title, body }) {

  return (
    <div className="post">
      <small>ID: {id}</small>
      <h1>userId: {userId}</h1>
      <h1>title: {title}</h1>
      <h1>body: {body}</h1>
    </div>
  )
}

export default Post
