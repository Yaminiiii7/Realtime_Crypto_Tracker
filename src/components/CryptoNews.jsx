import { useEffect, useState } from "react"
const API_KEY = import.meta.env.VITE_APP_API_KEY

function CryptoNews() {
    const [newsList,setNewsList]=useState()
    const URL=`https://min-api.cryptocompare.com/data/v2/news/?lang=EN&api_key=`+API_KEY;
    
    useEffect(()=>{
        const getNews=async ()=>{
        const response=await fetch(URL);
        const data=await response.json();
        console.log('News data:', data);
        setNewsList(data);
        }
        getNews().catch(console.error);
        },
    [])
    
    return(
        <div>
            {newsList && 
                newsList.Data.map((article)=>
                    <ul className="side-list">
                        <li className="news-article" key={article.title}>
                            <a href={article.url}>{article.title}</a>   
                        </li>                    
                    </ul>
                )                
            }
        </div>
    )
    
}

export default CryptoNews