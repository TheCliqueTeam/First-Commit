import "../../../../styles/homepage/starter/starter.css";
import { BranchIcon } from "../../../../assets/icons/pages/homepage/BranchIcon";
import { ButtonLink } from "../../../../assets/icons/pages/homepage/ButtonLink";
import { CONTRIBUTORS_COUNT, terminalLines, typingCommands } from "./content";
import { TerminalWindow } from "../../../../components/shared/Terminal/TerminalWindow";

export default function Starter() {
  return (
    <div className="grid">
      <section id="home" className="starter" aria-labelledby="starter-title">
        <div className="starter__copy">
          <p className="starter__badge">
            <BranchIcon aria-hidden="true" />
            main
            <span aria-hidden="true">·</span>
            {CONTRIBUTORS_COUNT} contributors
          </p>

          <h1 id="starter-title" className="starter__title">
            First <span className="starter__title-accent">Commit</span>
          </h1>

          <p className="starter__subtitle">
            Building our future, one commit at a time
          </p>

          <div className="starter__actions">
            <ButtonLink href="#projects">See our projects</ButtonLink>
            <ButtonLink href="#contributors" variant="secondary">
              Meet the team
            </ButtonLink>
          </div>
        </div>

        <TerminalWindow
          title=">_ ~/first-commit"
          lines={terminalLines}
          typingCommands={typingCommands}
        />
      </section>
    </div>
  );
}
