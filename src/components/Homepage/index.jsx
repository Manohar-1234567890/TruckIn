import {useState,useEffect} from "react"
import {useNavigate} from "react-router-dom"
import Cookies from "js-cookie"
import "./index.css"

const images = [
  "https://images.unsplash.com/photo-1601584115197-04ecc0da31d7",
  "https://images.unsplash.com/photo-1592838064575-70ed626d3a0e",
  "https://images.unsplash.com/photo-1586528116311-ad8dd3c8310d",
  "https://images.unsplash.com/photo-1494412651409-8963ce7935a7",
  "https://t3.ftcdn.net/jpg/10/11/77/16/360_F_1011771694_WsOf2sJbUN6DCOPIEmLdLruiGSm2NvJy.jpg"
]

const Homepage = () => {

  const [slide,setSlide] = useState(0)
  const navigate = useNavigate()

  useEffect(()=>{
    const interval = setInterval(()=>{
      setSlide(prev => (prev + 1) % images.length)
    },2000)

    return ()=> clearInterval(interval)
  },[])

  const logout = () => {
    Cookies.remove("auth_token")
    navigate("/login")
  }

  return(

    <div className="home-container">

      {/* HEADER */}

      <header className="header">
        <div className="truckin">

        <a href="#home">
  <img
    src="https://res.cloudinary.com/dpwioywsj/image/upload/v1773750869/image_2_lwu3do.png"
    alt="TruckIn Logo"
    className="logo-img"
  />
</a>
<h3>TRUCKIN</h3>
</div>

        <nav className="nav-links">

          <a href="#home">Home</a>
          <a href="#about">About</a>
          <a href="#contact">Contact</a>

          <button className="logout-btn" onClick={logout}>
            Logout
          </button>

        </nav>

      </header>

      {/* HERO / SLIDER */}

      <section id="home" className="hero">

        <img
        src={images[slide]}
        alt="transport"
        className="hero-img"
        />

        <div className="hero-overlay">

          <h1 className="hero-title">
            Smart Transport Solutions
          </h1>

          <p className="hero-text">
            Safe • Fast • Reliable logistics services
          </p>

          <button className="book-btn" onClick={()=>navigate("/booking")}>
            Book Transport
          </button>

        </div>

      </section>

      {/* ABOUT SECTION */}

<section id="about" className="about">

  <div className="about-container">

    <div className="about-text">

      <h2 className="about-title">
        Premium Logistics & Transport
      </h2>

      <p className="about-description">
        Our platform provides modern transportation solutions
        designed to move your goods safely, quickly and efficiently.
        With advanced logistics management and trusted drivers,
        we ensure every shipment reaches its destination securely.
        From small packages to heavy industrial loads, our smart
        transport network delivers reliability you can trust.
      </p>

    </div>

    <div className="services">

      <div className="service-card">
        <h3 className="icon">Truck Transport</h3>
        <p>Heavy load logistics for long distance shipping.</p>
      </div>

      <div className="service-card">
        <h3 className="icon">Lorry Service</h3>
        <p>Industrial cargo transport across cities.</p>
      </div>

      <div className="service-card">
        <h3 className="icon">Auto Delivery</h3>
        <p>Perfect for quick small city deliveries.</p>
      </div>

      <div className="service-card">
        <h3 className="icon">Tractor Transport</h3>
        <p>Ideal for agriculture and rural logistics.</p>
      </div>

    </div>

  </div>

</section>

      {/* CONTACT SECTION */}

      <section id="contact" className="contact">

        <h2>Contact Us</h2>

        <p>Email: support@truckin.com</p>
        <p>Phone: +91 98765 43210</p>
        <p>Location: Hyderabad, India</p>

      </section>

    </div>
  )
}

export default Homepage