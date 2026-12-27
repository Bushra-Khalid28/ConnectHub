
import { useState, useEffect } from 'react'
import './App.css'

const API = import.meta.env.VITE_API_URL || 'http://localhost:5000/api';

function App() {
  const [user, setUser] = useState(
    JSON.parse(localStorage.getItem('user')) || null
  )

  const [token, setToken] = useState(
    localStorage.getItem('token') || ''
  )

  const [authMode, setAuthMode] = useState('login')
  const [username, setUsername] = useState('')
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')

  const [postText, setPostText] = useState('')
  const [imageUrl, setImageUrl] = useState('')
  const [posts, setPosts] = useState([])
  const [commentText, setCommentText] = useState({})

  // LOGIN AND SIGNUP
  const handleAuth = async (e) => {
    e.preventDefault()

    const endpoint =
      authMode === 'signup' ? '/auth/signup' : '/auth/login'

    const body =
      authMode === 'signup'
        ? { username, email, password }
        : { email, password }

    try {
      const response = await fetch(`${API}${endpoint}`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json'
        },
        body: JSON.stringify(body)
      })

      const data = await response.json()

      if (!response.ok) {
        alert(data.message)
        return
      }

      localStorage.setItem('token', data.token)
      localStorage.setItem('user', JSON.stringify(data.user))

      setToken(data.token)
      setUser(data.user)

      alert(data.message)

      fetchPosts()

    } catch (error) {
      alert('Server connection failed')
    }
  }

  // FETCH POSTS FROM DATABASE
  const fetchPosts = async () => {
    try {
      const response = await fetch(`${API}/posts`)
      const data = await response.json()

      if (!response.ok) {
        console.log('Unable to fetch posts')
        return
      }

      const savedUser = JSON.parse(
        localStorage.getItem('user') || 'null'
      )

      setPosts(data.map(post => ({
        id: post._id,
        username: post.username,
        time: new Date(post.createdAt).toLocaleString(),
        text: post.content,
        image: post.image,
        likes: post.likes.length,
        liked: post.likes.some(
          like => String(like) === String(savedUser?._id)
        ),
        comments: post.comments.map(comment => ({
          username: comment.username,
          text: comment.text
        }))
      })))

    } catch (error) {
      console.log('Error fetching posts:', error)
    }
  }

  useEffect(() => {
    fetchPosts()
  }, [])

  // CREATE POST
  const handlePost = async () => {
    if (!postText.trim() && !imageUrl.trim()) {
      alert('Please write something or add an image!')
      return
    }

    try {
      const response = await fetch(`${API}/posts`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Authorization: `Bearer ${token}`
        },
        body: JSON.stringify({
          content: postText,
          image: imageUrl
        })
      })

      const data = await response.json()

      if (!response.ok) {
        alert(data.message)
        return
      }

      setPostText('')
      setImageUrl('')

      fetchPosts()

    } catch (error) {
      alert('Post create nahi hua!')
    }
  }

  // LIKE POST
  const handleLike = async (id) => {
    try {
      const response = await fetch(`${API}/posts/${id}/like`, {
        method: 'PUT',
        headers: {
          Authorization: `Bearer ${token}`
        }
      })

      const data = await response.json()

      if (!response.ok) {
        alert(data.message)
        return
      }

      fetchPosts()

    } catch (error) {
      alert('Like update nahi hua!')
    }
  }

  // ADD COMMENT
  const handleComment = async (id) => {
    if (!commentText[id]?.trim()) return

    try {
      const response = await fetch(`${API}/posts/${id}/comment`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Authorization: `Bearer ${token}`
        },
        body: JSON.stringify({
          text: commentText[id]
        })
      })

      const data = await response.json()

      if (!response.ok) {
        alert(data.message)
        return
      }

      setCommentText({
        ...commentText,
        [id]: ''
      })

      fetchPosts()

    } catch (error) {
      alert('Comment add nahi hua!')
    }
  }

  // LOGOUT
  const handleLogout = () => {
    localStorage.removeItem('token')
    localStorage.removeItem('user')

    setToken('')
    setUser(null)
    setPosts([])

    setEmail('')
    setPassword('')
    setUsername('')
  }

  // LOGIN / SIGNUP SCREEN
  if (!user) {
    return (
      <div className="auth-container">
        <div className="auth-card">

          <h1>Connect<span>Hub.</span></h1>

          <p>Connect with people and share your world.</p>

          <h2>
            {authMode === 'login'
              ? 'Welcome Back!'
              : 'Create Account'}
          </h2>

          <form onSubmit={handleAuth}>

            {authMode === 'signup' && (
              <input
                type="text"
                placeholder="Enter your username"
                value={username}
                onChange={(e) => setUsername(e.target.value)}
                required
              />
            )}

            <input
              type="email"
              placeholder="Enter your email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              required
            />

            <input
              type="password"
              placeholder="Enter your password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              required
            />

            <button type="submit">
              {authMode === 'login' ? 'Login' : 'Sign Up'}
            </button>

          </form>

          <p>
            {authMode === 'login'
              ? "Don't have an account?"
              : 'Already have an account?'}

            <button
              className="auth-switch"
              onClick={() =>
                setAuthMode(
                  authMode === 'login' ? 'signup' : 'login'
                )
              }
            >
              {authMode === 'login' ? ' Sign Up' : ' Login'}
            </button>
          </p>

        </div>
      </div>
    )
  }

  // MAIN CONNECTHUB FEED
  return (
    <div className="app">

      <header className="navbar">

        <div className="logo">
          Connect<span>Hub.</span>
        </div>

        <nav>
          <a className="active" href="#feed">Home</a>
          <a href="#feed">Explore</a>
          <a href="#feed">Community</a>
        </nav>

        <div className="profile">

          <div className="avatar">
            {user.username[0].toUpperCase()}
          </div>

          <span>{user.username}</span>

          <button onClick={handleLogout}>
            Logout
          </button>

        </div>

      </header>

      <main className="container">

        <section className="welcome">

          <h1>Welcome to ConnectHub 👋</h1>

          <p>
            Connect with people, share your thoughts and grow together.
          </p>

        </section>

        <div className="layout">

          <aside className="sidebar">

            <h3>Menu</h3>

            <a className="selected" href="#feed">🏠 Home</a>
            <a href="#feed">🌍 Explore</a>
            <a href="#feed">👥 Community</a>
            <a href="#feed">🔔 Notifications</a>
            <a href="#feed">⚙️ Settings</a>

          </aside>

          <section className="feed" id="feed">

            {/* CREATE POST */}

            <div className="create-post">

              <h2>Create a Post</h2>

              <textarea
                placeholder="What's on your mind?"
                value={postText}
                onChange={(e) => setPostText(e.target.value)}
              />

              <input
                type="text"
                placeholder="Enter image URL (optional)"
                value={imageUrl}
                onChange={(e) => setImageUrl(e.target.value)}
              />

              <div className="post-bottom">

                <span>💬 Share your thoughts</span>

                <button onClick={handlePost}>
                  Publish Post ↗
                </button>

              </div>

            </div>

            <h2 className="feed-heading">
              Your Social Feed
            </h2>

            {/* POSTS */}

            {posts.length === 0 && (
              <p>No posts yet. Be the first to share something!</p>
            )}

            {posts.map(post => (

              <div className="post-card" key={post.id}>

                <div className="post-header">

                  <div className="avatar">
                    {post.username?.[0]?.toUpperCase()}
                  </div>

                  <div>
                    <h3>{post.username}</h3>
                    <small>{post.time}</small>
                  </div>

                  <span className="more">•••</span>

                </div>

                {post.text && (
                  <p className="post-text">
                    {post.text}
                  </p>
                )}

                {post.image && (
                  <img
                    src={post.image}
                    alt="Post"
                    className="post-image"
                  />
                )}

                <div className="post-stats">

                  <span>❤️ {post.likes} Likes</span>

                  <span>
                    💬 {post.comments.length} Comments
                  </span>

                </div>

                <div className="post-actions">

                  <button
                    className={post.liked ? 'liked' : ''}
                    onClick={() => handleLike(post.id)}
                  >
                    {post.liked ? '❤️ Liked' : '🤍 Like'}
                  </button>

                  <button
                    onClick={() =>
                      document
                        .getElementById(`comment-${post.id}`)
                        .focus()
                    }
                  >
                    💬 Comment
                  </button>

                </div>

                {/* COMMENTS */}

                <div className="comments">

                  {post.comments.map((comment, index) => (

                    <p key={index}>
                      💬 <strong>{comment.username}:</strong>{' '}
                      {comment.text}
                    </p>

                  ))}

                </div>

                <div className="comment-box">

                  <input
                    id={`comment-${post.id}`}
                    placeholder="Write a comment..."
                    value={commentText[post.id] || ''}
                    onChange={(e) =>
                      setCommentText({
                        ...commentText,
                        [post.id]: e.target.value
                      })
                    }
                  />

                  <button onClick={() => handleComment(post.id)}>
                    Send
                  </button>

                </div>

              </div>

            ))}

          </section>

        </div>

      </main>

      <footer>
        © 2026 ConnectHub. Made with ❤️
      </footer>

    </div>
  )
}

export default App
