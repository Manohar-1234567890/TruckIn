import {BrowserRouter, Routes, Route} from "react-router-dom"

import Loginform from "./components/Loginform"
import Registerform from "./components/Registerform"
import ProtectedRoute from "./components/ProtectedRoute"
import Homepage from "./components/Homepage"
import ProductBooking from "./components/ProductBooking"

const App = () => {

  return(

    <BrowserRouter>

      <Routes>

        <Route path="/login" element={<Loginform />} />

        <Route path="/register" element={<Registerform />} />

        <Route
          path="/"
          element={
            <ProtectedRoute>
              <Homepage />
            </ProtectedRoute>
          }
        />

        <Route 
          path="/booking"
          element={
            <ProtectedRoute>
              <ProductBooking/>
            </ProtectedRoute>
          }
        />

      </Routes>

    </BrowserRouter>

  )
}

export default App