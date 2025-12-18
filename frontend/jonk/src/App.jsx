import { useState, useEffect } from 'react'

import './App.css'

function App() {
  const [data, setData] = useState()


   useEffect(() => {
    getData();

    async function getData() {
      const response = await fetch(
        "http://127.0.0.1:8000/api/data"
      );
      const data = await response.json();

      setData(data.data);
    }
  }, []);

  return (
    <div className="App">
      <h2 className='header'>Datas from laravel api</h2>
<div>
  
</div>
      {data && (
        <div className="">
          {data.map((person, index) => (
            <div key={index}>
              <h2 className='name'>{person.name}</h2>
              <h2 className='age'>{person.age}</h2>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}

export default App
