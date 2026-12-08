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
  ProjectsSection
} from "../../features/contributors";
import NotFound from "../../components/layout/NotFound";

import eleenaImage from "../../assets/images/Elina.webp";
import saraImage from "../../assets/images/Sara.webp";
import mahsaImage from "../../assets/images/Mahsa.webp";
import yasamanImage from "../../assets/images/Yasaman.webp";
import pianoImage from "../../assets/images/Resume/Piano.webp";
import blackCatImage from "../../assets/images/Resume/black-cat.webp";
import whiteCatImage from "../../assets/images/Resume/white-cat.webp";
import electronicImage from "../../assets/images/Resume/electronic.webp";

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
  const { slug } = useParams<{ slug: string }>();

  const { resume, loading, error } = useResume(slug);

  if (loading) {
    return <p className="resume-loading">Loading resume...</p>;
  }

  if (error || !resume) {
    return <NotFound page='resume' content={error || "This resume does not exist."}/>;
  }

  const assets = slug ? profileAssets[slug] : undefined;

  return (
    <main className="resume-page">
      <HeaderActions resumeFile={resume.resumeFile} />

      <ProfileIntroduction
        profile={resume.profile}
        image={assets?.image}
        interestImage={assets?.interestImage}
      />

      <AboutSection summary={resume.summary} />

      <ExperienceSection experiences={resume.experience} />

      <CertificatesSection certificates={resume.certificates} />

      <DevLogsSection devLogs={resume.devLogs} />

      <SkillsSection skills={resume.skills} />

      <EducationSection education={resume.education} />

      <ProjectsSection projects={resume.projects} />
    </main>
  );
}
