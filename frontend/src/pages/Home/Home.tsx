import "./Home.css";
import { Link } from "react-router-dom";
import { useEffect,useState } from "react"
// import topplista1 from "../../assets/images/t1.jpg"
// import topplista2 from "../../assets/images/t2.jpg"
// import topplista3 from "../../assets/images/t3.jpg"
// import topplista4 from "../../assets/images/t4.jpg"

import musik from "../../assets/images/musik.jpg"
import ljudböcker from "../../assets/images/ljudböcker.jpg"
import poddar from "../../assets/images/poddar.jpg"


export default function Home() {
  const [toplists,setToplists] = useState<any[]>([])

  useEffect(()=>{
    fetch("http://localhost:8001/toplists")
      .then(res=>res.json())
      .then(data => {
            console.log(data)
            setToplists(data)
          })
    },[])

  return (
    <div className="container home">

      <h1 className="mb-5 text-white text-center">
        Categorier
      </h1>

      <div className="row">

        <div className="col-md-4 mb-4">
          <Link to="/music" className="category-link category-card-wrapper">
            <img src={musik} alt="music" className="img-fluid category-img" />
            <div className="category-overlay"></div>
            <div className="card category-card">
              <h3>Musik</h3>
            </div>
          </Link>
        </div>

        <div className="col-md-4 mb-4">
          <Link to="/podcasts" className="category-link category-card-wrapper">
            <img src={ljudböcker} alt="ljudböcker" className="img-fluid" />
            <div className="category-overlay"></div>
            <div className="card category-card">
              <h3>Ljudböcker</h3>
            </div>
          </Link>
        </div>

        <div className="col-md-4 mb-4">
          <Link to="/books" className="category-link category-card-wrapper">
            <img src={poddar} alt="poddar" className="img-fluid" />
            <div className="category-overlay"></div>
            <div className="card category-card">
              <h3>Poddar</h3>
            </div>
          </Link>
        </div>
      </div>

      <h1 className="mb-4 mt-5 mb-5 text-white">Rekommenderade topplistor</h1>
      <div className="row mb-5">

        {/* <div className="col-md-3 mb-4">
          <div className="image-card">
            <img src={topplista1} alt="topplista1" className="img-fluid" />
            <div className="overlay-text">
              <h5>Topplista 1</h5>
              <p>Beskrivning eller info</p>
            </div>
          </div>
        </div>

        <div className="col-md-3 mb-4">
          <div className="image-card">
            <img src={topplista2} alt="topplista2" className="img-fluid" />
            <div className="overlay-text">
              <h5>Topplista 2</h5>
              <p>Beskrivning eller info</p>
            </div>
          </div>
        </div>

        <div className="col-md-3 mb-4">
          <div className="image-card">
            <img src={topplista3} alt="topplista3" className="img-fluid" />
            <div className="overlay-text">
              <h5>Topplista 3</h5>
              <p>Beskrivning eller info</p>
            </div>
          </div>
        </div>

        <div className="col-md-3 mb-4">
          <div className="image-card">
            <img src={topplista4} alt="topplista4" className="img-fluid" />
            <div className="overlay-text">
              <h5>Topplista 4</h5>
              <p>Beskrivning eller info</p>
            </div>
          </div>
        </div> */}

        {toplists.map((track,index)=>(

          <div key={index} className="col-md-3 mb-4">

            <div className="image-card">

              <img src={track.image ?? ""} className="img-fluid"/>

              <div className="overlay-text">

                <h5>{track.title}</h5>
                <p>{track.artist}</p>

                <audio controls>
                  <source src={track.preview} type="audio/mpeg"/>
                </audio>

              </div>

            </div>

          </div>

          ))}

      </div>

    </div>
  );
}