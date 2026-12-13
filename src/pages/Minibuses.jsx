import React, { useEffect, useState } from 'react';
import Cards from '../components/Cards'

export default function Minibuses(props) {
  const [vehicles, setvehicles] = useState([]);
  
    useEffect(() => {
          fetch("https://localhost:7153/api/Vehicles").then(response => response.json()).then(data => {setvehicles(data)})
        }, [])
  
    return (
      <div className="container my-4">
        <div className="row g-4">
          {
              vehicles.map(vehicles => <Cards key={vehicles.id} vehicles={vehicles}/>)
          }
        </div>
      </div>
    );
}