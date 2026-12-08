import { Link } from "react-router-dom";

type ErrorProps = {
    link: [string, string];
    buttonText: [string, string];
}

export default function ErrorActions({link, buttonText} : ErrorProps){
    return(
        <div className="error-actions">
            <Link to={link[0]} className="error-button error-button-primary">
                {buttonText[0]}
            </Link>
            <Link to={link[1]} className="error-button error-button-secondary">
                {buttonText[1]}
            </Link>
        </div>
    )
}
