import React, { useEffect , useState } from 'react'
import "../styles/Terms.css"
function Terms() {
  const [terms,setTerms] = useState([]);
  useEffect(()=>{
    fetch("http://localhost:8080/api/pages/type/Terms")
     .then((res)=>res.json())
     .then((data)=> setTerms(data))
     .catch((err)=> console.error("Error fetching Terms & Conditions...",err));

  },[]);
  return (

    <div className="terms-containers">
      <h1 className="terms-head">
        Terms & Conditions
      </h1>
      {terms.length === 0 ? (
      <div className="terms-box">
        
        <p>No Term & Condition were found.</p>
      </div>
      ) : (
        <div className="terms-grid">
          {terms.map((item)=> (
            <div className='terms-box' key={item.id}>
              <h2>{item.title}</h2>
              {item.extraInfo && (
                <p className='extra-info'>{item.extraInfo}</p>
              )}
              <p>{item.content}</p>
            </div>
          ))}
        </div>
      )}
      
    </div>
  );
}

export default Terms
