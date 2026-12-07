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

import eleenaImage from "../../assets/images/Elina.webp";
import pianoImage from "../../assets/images/Resume/Piano.webp";

const profileAssets: Record<
  string,
  { image?: string; interestImage?: string }
> = {
  eleena: {
    image: eleenaImage,
    interestImage: pianoImage,
  },
};

export function ResumePage() {
  const { slug } = useParams<{ slug: string }>();

  const { resume, loading, error } = useResume(slug);

  if (loading) {
    return <p className="resume-loading">Loading resume...</p>;
  }

  if (error || !resume) {
    return (
      <div className="resume-error">
        <h2>Resume Not Found</h2>
        <p>{error || "This resume does not exist."}</p>
      </div>
    );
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
