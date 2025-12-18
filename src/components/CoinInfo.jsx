import { useEffect, useState } from "react"
import { Link } from "react-router"
const API_KEY = import.meta.env.VITE_APP_API_KEY

const CoinInfo=({image,name,symbol})=>{
    const [price,setPrice]=useState(null)
    
    
    useEffect(()=>{
        const controller = new AbortController()
        async function getCoinPrice(){
            try{
                const response = await fetch(
                    `https://min-api.cryptocompare.com/data/price?fsym=${symbol}&tsyms=USD&api_key=` + API_KEY,
                    { signal: controller.signal }
                )
                const data=await response.json()
                setPrice(data)
            }catch(error){
                 if (error.name === "AbortError") {
                        // It's ok, don't do anything
                    } else {
                        console.error(error)
                    }
            }
    }
        getCoinPrice()
        return () => controller.abort()
    },[symbol]);

    return(
        <div>

            <ul>
                <li className="main-list" key={symbol}>
                    <Link
                        style={{ color: "White" }}
                        to={`/coinDetails/${symbol}`}
                        key={symbol}
                    >
                        <img className="icons" src={`https://www.cryptocompare.com${image}`} alt={"Small icon for ${name} crypto coin"}/>
                        {name} <span className="tab"></span>
                        {price? `$${price.USD} USD`:null}  
                    </Link>              
                </li>
            </ul>
                   
        </div>
    )
}
export default CoinInfo;