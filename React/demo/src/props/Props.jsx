import React from 'react'
import Cards from './Cards'

export default function Props() {
  return (
    <div className='d-flex'>
      <Cards title="demo 1" price={100} >
        <ul>
            <li>Home</li>
            <li>Home</li>
            <li>Home</li>
        </ul>
      </Cards>
      <Cards title="demo 2" price={200} />
      <Cards title="demo 3" price={300} >
        <p>Lorem ipsum dolor sit amet, consectetur adipisicing elit. Eum, adipisci.</p>
      </Cards>
      <Cards title="demo 4" price={400} />
     
    </div>
  )
}