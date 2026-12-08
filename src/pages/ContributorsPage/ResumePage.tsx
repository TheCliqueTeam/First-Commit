import { useParams } from "react-router-dom";

import { useResume } from "../../hooks/useResume";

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

  const { resume, loading, error } = useResume(slug);


  if (loading) {
    return <p className="resume-loading">Loading resume...</p>;
  }

  if (error || !resume) {
    return (
      <NotFound
        page="resume"
        content={error || "This resume does not exist."}
      />
    );
  }

  const assets = profileAssets[slug];

  return (
    <div className="grid">
      <main className="resume-page">
        <HeaderActions resumeFile={resume.resumeFile}
         availability={resume.availability}  />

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
            <DevLogsSection devLogs={resume.devLogs} />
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
