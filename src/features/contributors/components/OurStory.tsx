import dayOneImage from "../../../assets/images/day-one.webp";
import firstMeetingImage from "../../../assets/images/first-meeting.webp";
import bootcampImage from "../../../assets/images/during-bootcamp.webp";
import cliqueTeamImage from "../../../assets/images/the-clique-team.webp";
import "../../../styles/ContributorsPage/OurStory.css";
import "../../../styles/ContributorsPage/contributors-page.css";

const storyMoments = [
  {
    image: dayOneImage,
    description: "The team building together on their first day.",
  },
  {
    image: firstMeetingImage,
    description: "The teammates meeting and getting to know each other.",
  },
  {
    image: bootcampImage,
    description: "The team learning and coding during bootcamp.",
  },
  {
    image: cliqueTeamImage,
    description: "The four teammates together as The Clique.",
  },
];

export default function OurStory() {
  return (
    <main className="contributors-page">
      <section
        className="contributors-page__intro"
        aria-labelledby="contributors-page-title"
      >
        <p className="contributors-page__eyebrow">
          <span className="contributors-page__marker" aria-hidden="true">.</span>
          Meet The Clique
        </p>
        <h1 className="contributors-page__title" id="contributors-page-title">
          The people behind <span>First Commit</span>
        </h1>
        <p className="contributors-page__description">
          Four frontend engineers from MCI Bootcamp building together.
        </p>
      </section>

      <section className="our-story" aria-labelledby="our-story-title">
        <h2 className="our-story__title" id="our-story-title">
          <span className="our-story__title-accent">Our</span> Story
        </h2>

        <ol className="our-story__gallery">
          {storyMoments.map(({ image, description }) => (
            <li className="our-story__moment" key={image}>
              <img
                className="our-story__image"
                src={image}
                alt={description}
                loading="lazy"
              />
            </li>
          ))}
        </ol>
      </section>
    </main>
  );
}