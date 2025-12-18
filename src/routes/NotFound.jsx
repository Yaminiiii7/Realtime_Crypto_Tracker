import {Link} from "react-router";

const NotFound=()=>{
    return(
    <>
        <main>
            <p>There's nothing here</p>
            <Link style={{color:"white"}} to="/">Back to home</Link>
        </main>    
    </>
)
}
export default NotFound;
