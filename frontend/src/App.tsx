import { BrowserRouter, Routes, Route } from "react-router-dom"
import Navbar from "./components/Navbar"
import Footer from "./components/Footer"

import Login from "./pages/Login/Login"
import Register from "./pages/Register/Register"

import Home from "./pages/Home/Home"
import Music from "./pages/Music/Music"
import Podcasts from "./pages/Podcasts/Podcasts"
import Books from "./pages/Books/Books"

export default function App() {

  return (
    <BrowserRouter>

      <div className="app">

        <Navbar />
        <main className="content">
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/music" element={<Music />} />
            <Route path="/podcasts" element={<Podcasts />} />
            <Route path="/books" element={<Books />} />
            <Route path="/login" element={<Login />} />
            <Route path="/Register" element={<Register />} />
          </Routes>
        </main>
        <Footer />

      </div>

    </BrowserRouter>
  )
}