import {useState} from "react"
import {Link,Navigate,useNavigate} from "react-router-dom"
import Cookies from "js-cookie"
import "./index.css"

const Loginform = () => {

  const [username,setUsername] = useState("")
  const [password,setPassword] = useState("")
  const [error,setError] = useState("")
  const navigate = useNavigate()

  const submitForm = e => {
    e.preventDefault()

    const users = Cookies.get("users")

    if(!users){
      setError("User not registered")
      return
    }

    const usersList = JSON.parse(users)

    const validUser = usersList.find(
      each => each.username === username && each.password === password
    )

    if(validUser){
      Cookies.set("auth_token", username, {expires:7})

      navigate("/")

    }else{
      setError("Invalid Username or Password")
    }
  }

  return(
    <div className="login-bg">

      <form className="login-card" onSubmit={submitForm}>

        <h1 className="logo">LOGIN</h1>

        <div className="input-group">
          <input
          type="text"
          placeholder="Username"
          value={username}
          onChange={e=>setUsername(e.target.value)}
          />
        </div>

        <div className="input-group">
          <input
          type="password"
          placeholder="Password"
          value={password}
          onChange={e=>setPassword(e.target.value)}
          />
        </div>

        <button className="login-btn">
          LOGIN
        </button>

        {error && <p className="error">{error}</p>}

        <p className="register-text">
          Don't have account ?
          <Link to="/register"> Register Now</Link>
        </p>

      </form>

    </div>
  )
}

export default Loginform