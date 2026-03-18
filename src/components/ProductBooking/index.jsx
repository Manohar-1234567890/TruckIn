import {useState} from "react"
import "./index.css"

const ProductBooking = () => {

const [phoneOtpSent,setPhoneOtpSent] = useState(false)
const [emailOtpSent,setEmailOtpSent] = useState(false)

const sendPhoneOtp = () =>{
setPhoneOtpSent(true)
}

const sendEmailOtp = () =>{
setEmailOtpSent(true)
}

return(

<div className="booking-page">

<h1 className="booking-title">Book Your Transport</h1>

<div className="booking-container">

{/* PRODUCT CARD */}

<div className="card">

<h2>Product Details</h2>

<input placeholder="Product Name" className="input"/>

<select className="input">
<option>Product Type</option>
<option>Solid</option>
<option>Liquid</option>
<option>Gas</option>
</select>

<input
type="number"
placeholder="Product Weight (KG)"
className="input"
/>

<select className="input">
<option>Preferred Vehicle</option>
<option>Truck</option>
<option>Lorry</option>
<option>Auto</option>
<option>Tractor</option>
</select>

<label className="upload">
Upload Product Image
<input type="file"/>
</label>

<textarea
placeholder="Pickup Address"
className="input"
></textarea>

<textarea
placeholder="Delivery Address"
className="input"
></textarea>

</div>

{/* USER CARD */}

<div className="card">

<h2>User Details</h2>

<input placeholder="User Name" className="input"/>

<div className="otp-row">

<input
placeholder="Phone Number"
className="input"
/>

<button
className="otp-btn"
onClick={sendPhoneOtp}
>
Send OTP
</button>

</div>

{phoneOtpSent && (
<input
placeholder="Enter Phone OTP"
className="input"
/>
)}

<div className="otp-row">

<input
placeholder="Email ID"
className="input"
/>

<button
className="otp-btn"
onClick={sendEmailOtp}
>
Send OTP
</button>

</div>

{emailOtpSent && (
<input
placeholder="Enter Email OTP"
className="input"
/>
)}

</div>

</div>

<button className="search-btn">
Search Vehicle
</button>

</div>

)

}

export default ProductBooking