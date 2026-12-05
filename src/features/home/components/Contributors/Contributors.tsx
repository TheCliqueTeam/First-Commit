
import ContactCard from "./ContactCard";
import ContributorsHeader from "./ContributorsHeader";
import ContributorList from "./ContributorsList";
import TeamIntro from "./TeamIntro";
import type { ReactElement } from "react";
export default function Contributors(): ReactElement {
    return (
        <section id="contributors" className="contributors-body">
            <ContributorsHeader />
            <div className="contributors-top">
                <TeamIntro />
                <ContactCard />
            </div>
            <ContributorList />
        </section>
    )
}