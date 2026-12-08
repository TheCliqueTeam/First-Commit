import { Link } from "react-router-dom";
import { RightArrowIcon } from "../../../../assets/icons/arrows/RightArrowsIcon.";
import { EmailIconFill } from "../../../../assets/icons/social/EmailIcon";
import type { ReactElement } from "react";
export default function ContactCard(): ReactElement {
    return (
        <div className="contact-card">
            <h4 className="contact-title">Have an idea? <br />
                We'd love to hear from you.</h4>
            <div className="contact-buttons">
                <button className="chat-button">Try Chatwoot
                    <RightArrowIcon className="arrow-chatwoot-icon"/>

                </button>
                <Link to="/email" className="email-button">Email
                    <EmailIconFill className="email-icon"/>
                </Link>
            </div>
        </div>
    )
}