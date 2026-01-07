import { useEffect, useState } from 'react';
import './Card.css'
function Card({username,profileurl,reposurl,createdate,lastupdated}){
    return(
        <div id='container'>
        <div id="card">
        <div className="box">
            <img src={profileurl} alt="User Avatar" ></img>
            <h1 id="name">{username}</h1>

        </div>
        <div className="box">
            <Repos url={reposurl}/>
        </div>
        <div className="box">
            <h4 className='date'>Created At :{createdate}</h4>
            
            <h4 className='date'>Last Updated at : {lastupdated}</h4>
        </div>
        </div>
        </div>
    )
}

function Repos({url}){
  const [newdata, setNewdata] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  useEffect(() => {
    if (!url) return;
    setLoading(true);
    fetch(`${url}`)
      .then(res => res.json())
      .then(data => {
        setNewdata(data);
        setError(null);
      })
      .catch(err => setError(err.message))
      .finally(() => setLoading(false));
  }, [url]);

  if (loading) return <p>Loading repos...</p>;
  if (error) return <p>Error: {error}</p>;
  if (!newdata) return null;

  const repoList = newdata.map(repo => (
    <li className="repo" key={repo.id}>
        <h3>{repo.name}</h3></li>
  ));

  return <ul id="repos">{repoList}</ul>;

  
}

export default Card;