import React from 'react'
import { useParams } from 'react-router-dom';
const ShortenUrlPage = () => {
    const {url}=useParams();
    //for dynamic fetching of route from the url selection from the backend
    useEffect(()=>{
        if(url){
            window.location.href="http:://localhost:8080"+`${url}`;
        }
    }, [url])
  return null;
}

export default ShortenUrlPage