import { Link } from "react-router-dom"
import logo from "../assets/images/bt-logo.png"

export default function Navbar(){

    const user = JSON.parse(localStorage.getItem("user") || "null")

    const initials = user
    ? user.firstName[0] + user.lastName[0]
    : ""

    return(

        <nav className="navbar navbar-dark px-5">
            <Link className="navbar-brand" to="/">
                <img src={logo} alt="logo" style={{ height: "50px" }} />
            </Link>
            <div className="d-flex gap-3 align-items-center">
                {/* <Link className="nav-link text-light" to="/music">
                Music
                </Link>

                <Link className="nav-link text-light" to="/podcasts">
                Podcasts
                </Link>

                <Link className="nav-link text-light" to="/books">
                Books
                </Link> */}
                <Link className="nav-link text-light" to="/register">
                    Registrera dig                
                </Link>
                {user ? (
                <div
                    style={{
                        width:"40px",
                        height:"40px",
                        borderRadius:"50%",
                        background:"#1DB954",
                        display:"flex",
                        alignItems:"center",
                        justifyContent:"center",
                        color:"white",
                        fontWeight:"bold"}}>
                   {initials}
                </div>

                ) : (

                <Link className="btn btn-success" to="/login">
                    Login
                </Link>
                )}
            </div>
        </nav>
    )}