// import { FaLinkedin, FaInstagram, FaEnvelope, FaPhone } from "react-icons/fa";
import { Link } from "react-router-dom"
import { FaLinkedin, FaInstagram, FaEnvelope} from "react-icons/fa";
import logo from "../assets/images/bt-logo.png"

function Footer() {
  return (
    <footer className="text-white border-top border-secondary">
      <div className="container p-4 footer">
        <div className="row">

          {/* BRAND */}
          <div className="col-lg-4 col-md-12 mb-4">
            <Link className="navbar-brand" to="/">
                <img src={logo} alt="logo" style={{ height: "50px" }} />
            </Link>
          </div>

          {/* LINKS */}
          <div className="col-lg-4 col-md-12 mb-4">
            <h5 className="text-uppercase">Links</h5>
            <ul className="list-unstyled">
              <li><a href="/" className="text-white text-decoration-none">Home</a></li>
              <li><a href="/music" className="text-white text-decoration-none">Music</a></li>
              <li><a href="/podcasts" className="text-white text-decoration-none">Podcasts</a></li>
              <li><a href="/books" className="text-white text-decoration-none">Books</a></li>
            </ul>
          </div>

          {/* QUICK CONTACT */}
          <div className="col-lg-4 col-md-12 mb-4">
            <h5 className="text-uppercase">Contact</h5>

            <p>
              <FaEnvelope className="me-2" />
              <a href="mailto:info@Beatify.se" className="text-white text-decoration-none">
                mailto:info@Beatify.se
              </a>
            </p>

            {/* <p>
              <FaPhone className="me-2" />
              <a href="tel:+46 72-000 00 00" className="text-white text-decoration-none">
                072-000 00 00
              </a>
            </p> */}

            <p className="d-flex gap-3 mt-3">
              <a
                href="https://www.linkedin.com/in/"
                target="_blank"
                rel="noopener noreferrer"
                className="text-white fs-4"
              >
                <FaLinkedin />
              </a>

              <a
                href="https://www.instagram.com/"
                target="_blank"
                rel="noopener noreferrer"
                className="text-white fs-4"
              >
                <FaInstagram />
              </a>
            </p>
          </div>

        </div>
      </div>

      <div className="text-center p-3 border-top border-secondary">
        © {new Date().getFullYear()} Beatify. All rights reserved.
      </div>
    </footer>
  );
}

export default Footer;
