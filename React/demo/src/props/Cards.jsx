import React from 'react'

export default function Cards({title,price,children}) {
  return (
    <div>
 <div className="card" style={{width: '18rem'}}>
  <img src="..." className="card-img-top" alt="..." />
  <div className="card-body">
    <h5 className="card-title">{title}</h5>
    <p className="card-text">{children || "this is a content"}</p>
    <a href="#" className="btn btn-primary">${price}</a>
  </div>
</div>

    </div>
  )
}
