import { useParams } from "react-router-dom";

import { getResume } from "../../features/contributors/api/resume-api";
import type { Resume } from "../../features/contributors/types/resume-types";
import { useSlugResource } from "../../hooks/useSlugResource";
import ResumeSkeleton from "../../features/contributors/components/resume/ResumeSkeleton";

import {
  HeaderActions,
  ProfileIntroduction,
  AboutSection,
  ExperienceSection,
  CertificatesSection,
  DevLogsSection,
  SkillsSection,
  EducationSection,
  ProjectsSection,
} from "../../features/contributors";

import NotFound from "../../components/layout/NotFound";
import { ErrorPage } from "../../components/layout/Error";

import eleenaImage from "../../assets/images/Elina.webp";
import saraImage from "../../assets/images/Sara.webp";
import mahsaImage from "../../assets/images/Mahsa.webp";
import yasamanImage from "../../assets/images/Yasaman.webp";

import pianoImage from "../../assets/images/resume/interests/piano.webp";
import blackCatImage from "../../assets/images/resume/interests/black-cat.webp";
import whiteCatImage from "../../assets/images/resume/interests/white-cat.webp";
import electronicImage from "../../assets/images/resume/interests/electronic.webp";

const profileAssets: Record<
  string,
  { image?: string; interestImage?: string }
> = {
  "eleena-hozhabri": {
    image: eleenaImage,
    interestImage: pianoImage,
  },
  "sara-moradkhani": {
    image: saraImage,
    interestImage: blackCatImage,
  },
  "mahsa-mousavinia": {
    image: mahsaImage,
    interestImage: whiteCatImage,
  },
  "yasaman-nasiri": {
    image: yasamanImage,
    interestImage: electronicImage,
  },

  // Keep the old route IDs working as well.
  eleena: {
    image: eleenaImage,
    interestImage: pianoImage,
  },
  sara: {
    image: saraImage,
    interestImage: blackCatImage,
  },
  mahsa: {
    image: mahsaImage,
    interestImage: whiteCatImage,
  },
  yasaman: {
    image: yasamanImage,
    interestImage: electronicImage,
  },
};

export function ResumePage() {
  const { slug = "" } = useParams<{ slug: string }>();

  const state = useSlugResource<Resume>(slug, getResume, {
    errorMessage: "Unable to load this resume.",
  });

  if (state.status === "loading") {
    return <ResumeSkeleton />;
  }

  if (state.status === "error") {
    return <ErrorPage/>
  }

  if (state.status === "not-found") {
    return (
      <NotFound
        title="Resume"
        content="This resume does not exist."
        buttons={[
          {
            link: "/contributors",
            text: "Meet The Clique",
            variant: "secondary",
          },
        ]}
      />
    );
  }

  const resume = state.data;
  const assets = profileAssets[slug ?? ""];

  return (
    <div className="grid">
      <main className="resume-page">
        <HeaderActions
          resumeFile={resume.resumeFile}
          availability={resume.availability}
        />

        <ProfileIntroduction
          profile={resume.profile}
          image={assets?.image}
          interestImage={assets?.interestImage}
        />

        <div className="resume-columns">
          {/* Left column */}
          <div className="resume-column">
            <AboutSection summary={resume.summary} />

            <SkillsSection skills={resume.skills} />

            <DevLogsSection authorSlug={resume.slug} />
          </div>

          {/* Right column */}
          <div className="resume-column">
            <ExperienceSection experiences={resume.experience} />

            <EducationSection education={resume.education} />

            <CertificatesSection certificates={resume.certificates} />
          </div>
        </div>

        <ProjectsSection projects={resume.projects} />
      </main>
    </div>
  );
}
