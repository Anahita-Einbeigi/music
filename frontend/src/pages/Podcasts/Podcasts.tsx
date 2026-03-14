import { useEffect,useState } from "react"

export default function Podcasts(){

  const [data,setData]=useState<any[]>([])

  useEffect(()=>{
    fetch("http://localhost:8001/podcasts")
      .then(res=>res.json())
      .then(data=>setData(data))
  },[])

  return(

    <div className="container podcasts">

      <h1 className="text-white mt-5 mb-5 text-center">Podcasts</h1>

      <div className="row">

        {data.map((pod,index)=>(

          <div key={index} className="col-md-4 mb-4">

            <div className="card">

              <img src={pod.image} className="card-img-top"/>

              <div className="card-body">

                <h5>{pod.title}</h5>

                {pod.preview && (
                  <audio controls>
                    <source src={pod.preview} type="audio/mpeg"/>
                  </audio>
                )}

              </div>

            </div>

          </div>

        ))}

      </div>

    </div>
  )
}