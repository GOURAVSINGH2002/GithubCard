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
    <div className="flex justify-center items-center" >
    
    <Card username={data.login} profileurl={data.avatar_url} reposurl={data.public_repos} followers={data.followers} following={data.following} createdate={data.created_at} lastupdated={data.updated_at} name={data.name}></Card>
    </div>
  )
}


function App(){
  const [name,setname] = useState("");
  const ref= useRef(0);
  function handlebutton(){
    setname(ref.current.value);
  }
  return(
    <div className='p-2'>
    <input  className=' border rounded-2xl mx-[20px] px-5' ref={ref} type="text" placeholder="Enter your username"></input>
    <button className=' border rounded-2xl px-5 bg-blue-400 'onClick={handlebutton}>Show</button>
    <Section username={name}/>
    {/* {name?<Section username={name}/> :null} */}
    </div>
  )

}
export default App;