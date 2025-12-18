import './App.css'
import {useState,useEffect} from 'react';
import CoinInfo from "./components/CoinInfo";
import SideNav from "./components/SideNav";

const API_KEY=import.meta.env.VITE_APP_API_KEY
function App() {
  const [list, setList] = useState(null)
  const [filteredResults, setFilteredResults] = useState([])
  const [searchInput, setSearchInput] = useState("")

  const URL='https://min-api.cryptocompare.com/data/top/totalvolfull?limit=10&tsym=USD&api_key='+API_KEY;
  useEffect(()=>{
    async function fetchAllCoinData(){
      const response=await fetch(URL);
      const data=await response.json();
      setList(data)
    }
    fetchAllCoinData().catch(console.error)
  },[URL])

  const searchItems=(searchValue)=>{
    setSearchInput(searchValue)
    if(searchValue!==""){
      const filteredData = list.Data.filter((item) => 
      Object.values(item.CoinInfo)
        .join("")
        .toLowerCase()
        .includes(searchValue.toLowerCase())
    )
    setFilteredResults(filteredData)
    }else{
      setFilteredResults(list.Data)
    }

  }


  return (
    <div className="whole-page">
      <SideNav />
      <h1>My Crypto List</h1>
      <input
          type="text"
          placeholder="Search..."
          onChange={(inputString) => searchItems(inputString.target.value)}
      />
      {searchInput.length > 0
  ? filteredResults
      .map(coin => {
        const coinData = coin.CoinInfo
        if (
          coinData.Algorithm !== "N/A" &&
          coinData.ProofType !== "N/A"
        ) {
          return (
            <CoinInfo
              key={coinData.Name}
              image={coinData.ImageUrl}
              name={coinData.FullName}
              symbol={coinData.Name}
            />
          )
        }
        return null
      })
  : list?.Data
      .map(data => data.CoinInfo)
      .filter(
        (coinData) =>
          coinData.Algorithm !== "N/A" &&
          coinData.ProofType !== "N/A"
      )
      .map(coinData => (
        <CoinInfo
          key={coinData.Name}
          image={coinData.ImageUrl}
          name={coinData.FullName}
          symbol={coinData.Name}
        />
      ))}
                
    </div>
  )
}

export default App
