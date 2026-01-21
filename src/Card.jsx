import { useEffect, useState } from 'react';
import github from './assets/github.png'
import './App.css'
function Card({username,profileurl,reposurl,followers,following,createdate,lastupdated,name}){
    return(
        <div className='w-[350px] h-[500px]   border mt-[50px] relative rounded-2xl'>
            <div className='  w-full h-[30%] bg-red-400 rounded-t-2xl'>
                <img src={github} alt='git img' className='w-11 h-11 rounded-full ml-[300px] py-2' />
            </div>
            <img src={profileurl} alt='img' className='absolute top-[11%]  left-[90px]  rounded-full w-[170px] h-[170px] '></img>
            <div className='w-full h-[70%] pt-[90px] flex flex-col '>

                <div className='flex justify-center items-center text-3xl'>
                    <p>{name}</p>
                </div>
                <div className='flex justify-center items-center text-[13px] text-[#A6A6A6] mt-[10px]'>
                    <p>@{username}</p>
                </div>
                
                <div className='flex gap-4 mx-2 px-2 py-4 justify-around items-center border rounded-3xl border-[#A6A6A6] mt-[25px]'>
                    <p className='text-center text-[17px]'>{followers}<br/><span className='text-[#A6A6A6]'>Followers</span></p>
                    <p className='text-center'>{following}<br/><span className='text-[#A6A6A6]'>Following</span></p>
                    <p className='text-center'>{reposurl}<br/><span className='text-[#A6A6A6]'>Repositories</span></p>
                </div>
                <div className='flex justify-center items-center text-[13px] text-[#3D3D3D] mt-[15px] '>
                    <p>Created At : {createdate}</p>
                </div>
                <div className='flex justify-center items-center text-[13px] text-[#3D3D3D] mt-[15px] '>
                    <p>Last Updated At : {lastupdated}</p>
                </div>
            </div>
        </div>
        // <div id='container'>
        // <div id="card">
        // <div className="box">
        //     <img src={profileurl} alt="User Avatar" ></img>
        //     <h1 id="name">{username}</h1>

        // </div>
        // <div className="box">
        //     <Repos url={reposurl}/>
        // </div>
        // <div className="box">
        //     <h4 className='date'>Created At :{createdate}</h4>
            
        //     <h4 className='date'>Last Updated at : {lastupdated}</h4>
        // </div>
        // </div>
        // </div>
    )
}

// function Repos({url}){
//   const [newdata, setNewdata] = useState(null);
//   const [loading, setLoading] = useState(false);
//   const [error, setError] = useState(null);

//   useEffect(() => {
//     if (!url) return;
//     setLoading(true);
//     fetch(`${url}`)
//       .then(res => res.json())
//       .then(data => {
//         setNewdata(data);
//         setError(null);
//       })
//       .catch(err => setError(err.message))
//       .finally(() => setLoading(false));
//   }, [url]);

//   if (loading) return <p>Loading repos...</p>;
//   if (error) return <p>Error: {error}</p>;
//   if (!newdata) return null;

//   const repoList = newdata.map(repo => (
//     <li className="repo" key={repo.id}>
//         <h3>{repo.name}</h3></li>
//   ));

//   return <ul id="repos">{repoList}</ul>;

  
// }

export default Card;