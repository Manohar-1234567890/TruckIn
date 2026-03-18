import {useState} from "react"
import {useNavigate, Link} from "react-router-dom"
import Cookies from "js-cookie"
import "./index.css"

const Registerform = () => {

  const [username,setUsername] = useState("")
  const [password,setPassword] = useState("")
  const [confirmPassword,setConfirmPassword] = useState("")
  const [error,setError] = useState("")
  const navigate = useNavigate()

  const registerUser = e => {
    e.preventDefault()

    if(password !== confirmPassword){
      setError("Passwords do not match")
      return
    }

    const users = Cookies.get("users")
    let usersList = users ? JSON.parse(users) : []

    const userExists = usersList.find(
      each => each.username === username
    )

    if(userExists){
      setError("Username already exists")
      return
    }

    usersList.push({username,password})

    Cookies.set("users", JSON.stringify(usersList), {expires:7})

    navigate("/")
  }

  return(

    <div className="login-bg">

      <form className="login-card" onSubmit={registerUser}>

        <h1 className="logo">REGISTER</h1>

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

        <div className="input-group">
          <input
          type="password"
          placeholder="Confirm Password"
          value={confirmPassword}
          onChange={e=>setConfirmPassword(e.target.value)}
          />
        </div>

        <button className="login-btn">
          REGISTER
        </button>

        {error && <p className="error">{error}</p>}

        <p className="register-text">
          Already have account ?
          <Link to="/"> Login</Link>
        </p>

      </form>

    </div>

  )
}

export default Registerform