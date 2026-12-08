import { Link } from "react-router-dom";
import type { ReactElement } from "react";
type ContributorCardProps={
    name:string;
    lastName:string;
    image:string;

}
export default function ContributorCard({
    name,
    lastName,
    image,
}:ContributorCardProps):ReactElement{

    const link = name.toLowerCase()
    return(
        <Link to={`/contributors/${link}`} className="contributor-card">
            <img src={image} alt={`${name}${lastName}`} className="contributor-image" />
            <div className="contributor-name">
                <p>{name}</p>
                <p>{lastName}</p>
            </div>
        </Link>
        

    )
}