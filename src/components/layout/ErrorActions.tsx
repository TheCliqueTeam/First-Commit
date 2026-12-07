import { Link } from "react-router-dom";
export default function ErrorActions(){
    return(
        <div className="error-actions">
            <Link to="/" className="error-button error-button-primary">
                Back to root
            </Link>
            <Link to="/projects" className="error-button error-button-secondary">
                See our Projects
            </Link>
        </div>
    )
}
