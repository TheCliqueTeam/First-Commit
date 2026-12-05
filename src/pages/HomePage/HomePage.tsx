import Starter from "../../features/home/components/Starter/Starter";
import Contributors from "../../features/home/components/Contributors/Contributors";
import Projects from "../../features/home/components/Projects/Projects";
import Devlogs from "../../features/home/components/Devlogs/Devlogs";

export default function HomePage() {
  return (
    <>
      <Starter />
      <Contributors />
      <Projects />
      <Devlogs />
    </>
  );
}
