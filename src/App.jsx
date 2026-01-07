import { useEffect, useRef, useState } from "react";
import Card from './Card'

function Section({username}){
  const [data,setData]= useState(null);
  const [loading,setLoading] = useState(false);
  const [error,setError] = useState(null);
  useEffect(()=>{
    if (!username) return;
    setLoading(true);
    fetch(`https://api.github.com/users/${username}`)
      .then(res=>res.json())
      .then(data=>{
        setData(data);
        setError(null);
      })
      .catch(err=>setError(err.message))
      .finally(()=>{
        setLoading(false);
      })
    
  },[username]);

  if(loading) return <p>Loading...</p>
  if(error) return <p>Error:{error}</p>
  if (!data) return null;
  return(
    <>
    
    <Card username={data.login} profileurl={data.avatar_url} reposurl={data.repos_url} createdate={data.created_at} lastupdated={data.updated_at} ></Card>
    </>
  )
}


function App(){
  const [name,setname] = useState("");
  const ref= useRef(0);
  function handlebutton(){
    setname(ref.current.value);
  }
  return(
    <>
    <input ref={ref} type="text" placeholder="Enter your username"></input>
    <button onClick={handlebutton}>Show</button>
    {name?<Section username={name}/> :null}
    </>
  )

}
export default App;