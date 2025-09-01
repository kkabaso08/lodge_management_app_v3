import { Link } from "react-router-dom";

const Unauthorized = () => {
    return (
        <div className="container text-center my-5">
            <h1 className="text-danger">Access Denied</h1>
            <p>You do not have permission to view this page.</p>
            <Link to="/" className="btn btn-primary">Go to Dashboard</Link>
        </div>
    );
}

export default Unauthorized;