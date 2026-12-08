import ContributorCard from "./ContributorCard";
import SaraMoradkhani from "../../../../assets/images/Sara.webp";
import MahsaMousavinia from "../../../../assets/images/Mahsa.webp";
import ElinaHozhabri from "../../../../assets/images/Elina.webp"
import YasamanNasiri from "../../../../assets/images/Yasaman.webp"
import type { ReactElement } from "react";
export default function ContributorList():ReactElement{
    return(
        <div className="contributors-list">
        <ContributorCard name="Yasaman" lastName="Nasiri" image={YasamanNasiri}  />
        <ContributorCard name="Mahsa" lastName="Mousavinia" image={MahsaMousavinia}  />
        <ContributorCard name="Eleena" lastName="Hozhabri" image={ElinaHozhabri}  />
        <ContributorCard name="Sara" lastName="Moradkhani" image={SaraMoradkhani}  />
        </div>
    )

}