import { Link } from "react-router";

function NotFound() {
    return(
        <>
            404 Not Found
            <Link to='/'>Home</Link>
        </>
    )
}

export default NotFound;