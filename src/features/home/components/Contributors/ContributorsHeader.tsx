import {Link} from "react-router-dom";
import { RightLineArrowIcon } from "../../../../assets/icons/arrows/RightArrowsIcon.";

export default function ContributorsHeader(){
    return(
        <div className="contributors-header">
            <div className="contributors-header-title">
                <p className="terminal-text">$ git shortlog -sn</p>
                <h2 className="page-title">Contributors</h2>
                <p className="page-description">Behind every interface is a team of minds turning ideas into reality.</p>
            </div>
            <Link to="/contributors" className="contributors-header-button">
                More Info 
                <RightLineArrowIcon className="arrown-icon" />
            </Link>
        </div>
        
    )
}

