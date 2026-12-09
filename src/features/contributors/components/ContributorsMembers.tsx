import { useSearchParams } from "react-router-dom";
import MemberCard from "./MemberCard";
import { contributors } from "../contributorsData";

export default function ContributorsMembers() {
  const [searchParams, setSearchParams] = useSearchParams();

  const showOpenToWork = searchParams.get("status") === "open";

  const filteredContributors = showOpenToWork
    ? contributors.filter((contributor) => contributor.workStatus === "open")
    : contributors;

  const toggleOpenToWork = () => {
    const nextParams = new URLSearchParams(searchParams);

    if (showOpenToWork) {
      nextParams.delete("status");
    } else {
      nextParams.set("status", "open");
    }

    setSearchParams(nextParams);
  };

  return (
    <section className="contributors-members" aria-labelledby="members-title">
      <div className="contributors-members__header">
        <h2 className="contributors-members__title" id="members-title">
          Get to know us better
        </h2>

        <button
          type="button"
          className={`contributors-members__filter ${
            showOpenToWork ? "contributors-members__filter--active" : ""
          }`}
          onClick={toggleOpenToWork}
          aria-pressed={showOpenToWork}
        >
          <span className="contributors-members__filter-dot" />
          Open to Work
        </button>
      </div>

      <div className="contributors-members__grid">
        {filteredContributors.map((contributor) => (
          <MemberCard key={contributor.id} contributor={contributor} />
        ))}
      </div>
    </section>
  );
}
