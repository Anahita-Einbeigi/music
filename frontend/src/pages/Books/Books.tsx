import { useEffect,useState } from "react"

export default function Books(){

  const [data,setData]=useState<any[]>([])

  useEffect(()=>{
    fetch("http://localhost:8001/books")
      .then(res=>res.json())
      .then(data=>setData(data))
  },[])

  return(

    <div className="container books">

      <h1 className="text-white mt-5 mb-5 text-center">Audiobooks</h1>

      <div className="row">

        {data.map((book,index)=>(

          <div key={index} className="col-md-4 mb-4">

            <div className="card">

              <div className="card-body">

                <h5>{book.title}</h5>

                {book.audio && (
                  <audio controls>
                    <source src={book.audio} type="audio/mpeg"/>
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