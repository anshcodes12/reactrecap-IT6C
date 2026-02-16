import { useState } from 'react'
import './App.css'

function App() {
 const [data, setData] = useState([]);
 async function getServerData(){
  // alert("hiii");
  const serverData = await fetch('http://localhost:4002/data')
  const jsondata = serverData.json();
  setData(jsondata);
 }
 return(
  <>
  <h2>Fetching using node</h2>
  <button onClick={getServerData}>fetchdata</button>
  {JSON.stringify(data)}
  </>
 )
}

export default App