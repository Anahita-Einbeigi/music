import { useEffect, useState } from "react"
import "./Music.css"

export default function Music(){

  const [tracks,setTracks]=useState<any[]>([])

  useEffect(()=>{
    fetch("http://localhost:8001/music")
      .then(res=>res.json())
      .then(data=>{
        console.log("Fetched data:", data)
        setTracks(data)
      })
      .catch(err => console.error("Fetch error:", err))
  },[])

  return(

    <div className="container music">

      <h1 className="mb-5 mt-5 text-white text-center">Music</h1>

      <div className="row">

        {tracks.map((track,index)=>(

          <div key={index} className="col-md-4 mb-4">

            <div className="card">

              <img src={track.image} className="card-img-top"/>

              <div className="card-body">

                <h5>{track.title}</h5>
                <p>{track.artist}</p>

                <audio controls>
                  <source src={track.preview} type="audio/mpeg" />
                </audio>

              </div>

            </div>

          </div>

        ))}

      </div>

    </div>
  )
}