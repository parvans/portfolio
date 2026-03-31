"use client";

import {
  useDeferredValue,
  useEffect,
  useRef,
  useState,
  type FormEvent,
  type KeyboardEvent,
} from "react";
import {
  asciiBanner,
  certifications,
  commands,
  contactLinks,
  education,
  experience,
  profile,
  projects,
  skillGroups,
  terminalPrompt,
  type CommandName,
} from "./portfolio-data";

type OutputKind = "welcome" | CommandName | "unknown";

type TerminalEntry =
  | {
      id: number;
      type: "command";
      command: string;
    }
  | {
      id: number;
      type: "output";
      outputKind: OutputKind;
      attemptedCommand?: string;
    };

const commandDescriptions: Record<CommandName, string> = {
  help: "List available commands and keyboard shortcuts.",
  about: "Show profile, experience, and education.",
  projects: "Display selected GitHub projects and live links.",
  skills: "Print the current technical toolkit.",
  contact: "Show email, phone, LinkedIn, and GitHub.",
  clear: "Reset the terminal screen.",
};

function isCommand(value: string): value is CommandName {
  return commands.includes(value as CommandName);
}

export default function Home() {
  const nextIdRef = useRef(1);
  const terminalHistoryRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);
  const [input, setInput] = useState("");
  const [historyIndex, setHistoryIndex] = useState<number | null>(null);
  const [draftInput, setDraftInput] = useState("");
  const [commandMemory, setCommandMemory] = useState<string[]>([]);
  const [entries, setEntries] = useState<TerminalEntry[]>([
    {
      id: 0,
      type: "output",
      outputKind: "welcome",
    },
  ]);

  const deferredInput = useDeferredValue(input);
  const autocompleteMatch = getAutocompleteMatch(deferredInput);

  useEffect(() => {
    inputRef.current?.focus();
  }, []);

  useEffect(() => {
    const container = terminalHistoryRef.current;
    if (!container) {
      return;
    }

    container.scrollTo({
      top: container.scrollHeight,
      behavior: "smooth",
    });
  }, [entries]);

  function resetTerminal() {
    setEntries([
      {
        id: nextIdRef.current++,
        type: "output",
        outputKind: "welcome",
      },
    ]);
  }

  function runCommand(rawValue: string) {
    const submittedCommand = rawValue.trim();

    if (!submittedCommand) {
      return;
    }

    const normalizedCommand = submittedCommand.toLowerCase();

    setCommandMemory((currentHistory) => [...currentHistory, submittedCommand]);
    setHistoryIndex(null);
    setDraftInput("");
    setInput("");

    if (normalizedCommand === "clear") {
      resetTerminal();
      return;
    }

    const commandEntry: TerminalEntry = {
      id: nextIdRef.current++,
      type: "command",
      command: submittedCommand,
    };

    const outputEntry: TerminalEntry = isCommand(normalizedCommand)
      ? {
          id: nextIdRef.current++,
          type: "output",
          outputKind: normalizedCommand,
        }
      : {
          id: nextIdRef.current++,
          type: "output",
          outputKind: "unknown",
          attemptedCommand: submittedCommand,
        };

    setEntries((currentEntries) => [...currentEntries, commandEntry, outputEntry]);
  }

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    runCommand(input);
  }

  function handleKeyDown(event: KeyboardEvent<HTMLInputElement>) {
    if (event.key === "Tab") {
      event.preventDefault();

      if (autocompleteMatch) {
        setInput(autocompleteMatch);
      }

      return;
    }

    if (event.key === "ArrowUp") {
      event.preventDefault();

      if (!commandMemory.length) {
        return;
      }

      if (historyIndex === null) {
        setDraftInput(input);
        const nextIndex = commandMemory.length - 1;
        setHistoryIndex(nextIndex);
        setInput(commandMemory[nextIndex]);
        return;
      }

      const nextIndex = Math.max(historyIndex - 1, 0);
      setHistoryIndex(nextIndex);
      setInput(commandMemory[nextIndex]);
      return;
    }

    if (event.key === "ArrowDown") {
      event.preventDefault();

      if (historyIndex === null) {
        return;
      }

      const nextIndex = historyIndex + 1;

      if (nextIndex >= commandMemory.length) {
        setHistoryIndex(null);
        setInput(draftInput);
        return;
      }

      setHistoryIndex(nextIndex);
      setInput(commandMemory[nextIndex]);
    }
  }

  return (
    <main className="shell">
      <section
        className="terminal"
        aria-label="Terminal style portfolio"
        onClick={() => inputRef.current?.focus()}
      >
        <header className="terminal__header">
          <div className="terminal__buttons" aria-hidden="true">
            <span className="terminal__button terminal__button--close" />
            <span className="terminal__button terminal__button--minimize" />
            <span className="terminal__button terminal__button--maximize" />
          </div>
          <div className="terminal__title">
            parvan@portfolio:~ <span className="terminal-cursor" />
          </div>
        </header>

        <div className="terminal__body">
          <div className="terminal__history" ref={terminalHistoryRef}>
            {entries.map((entry) =>
              entry.type === "command" ? (
                <div className="command-line" key={entry.id}>
                  <span className="prompt-label">{terminalPrompt}</span>{" "}
                  <span className="command-line__text">{entry.command}</span>
                </div>
              ) : (
                <OutputBlock key={entry.id} entry={entry} />
              ),
            )}
          </div>

          <footer className="terminal__footer">
            <form className="prompt-form" onSubmit={handleSubmit}>
              <label className="prompt-row">
                <span className="prompt-label">{terminalPrompt}</span>
                <input
                  ref={inputRef}
                  className="prompt-input"
                  value={input}
                  onChange={(event) => {
                    setInput(event.target.value);
                    if (historyIndex !== null) {
                      setHistoryIndex(null);
                    }
                  }}
                  onKeyDown={handleKeyDown}
                  autoCapitalize="none"
                  autoComplete="off"
                  autoCorrect="off"
                  enterKeyHint="go"
                  placeholder="type a command..."
                  spellCheck={false}
                  aria-label="Command input"
                />
              </label>
            </form>

            <div className="terminal__hint">
              {autocompleteMatch && deferredInput.trim() ? (
                <>
                  Press <span className="hint-key">Tab</span> to autocomplete to{" "}
                  <span className="hint-command">{autocompleteMatch}</span>
                </>
              ) : (
                <>
                  Use <span className="hint-key">Tab</span> for autocomplete and{" "}
                  <span className="hint-key">Up/Down</span> for command history.
                </>
              )}
            </div>
          </footer>
        </div>
      </section>
    </main>
  );
}

function getAutocompleteMatch(value: string) {
  const normalizedValue = value.trim().toLowerCase();

  if (!normalizedValue) {
    return null;
  }

  return commands.find((command) => command.startsWith(normalizedValue)) ?? null;
}

function OutputBlock({
  entry,
}: {
  entry: Extract<TerminalEntry, { type: "output" }>;
}) {
  switch (entry.outputKind) {
    case "welcome":
      return <WelcomeOutput />;
    case "help":
      return <HelpOutput />;
    case "about":
      return <AboutOutput />;
    case "projects":
      return <ProjectsOutput />;
    case "skills":
      return <SkillsOutput />;
    case "contact":
      return <ContactOutput />;
    case "clear":
      return null;
    case "unknown":
      return <UnknownOutput attemptedCommand={entry.attemptedCommand ?? ""} />;
    default:
      return null;
  }
}

function WelcomeOutput() {
  return (
    <section className="output-block output-block--welcome">
      <pre className="banner">{asciiBanner.join("\n")}</pre>
      <p className="welcome-subtitle">{profile.role}</p>
      <p className="welcome-copy">
        Type <span className="inline-code">'help'</span> to see available commands
        <span className="terminal-cursor" />
      </p>
    </section>
  );
}

function HelpOutput() {
  return (
    <section className="output-block">
      <p className="output-heading">Available commands</p>
      <div className="command-list">
        {commands.map((command) => (
          <div className="command-list__item" key={command}>
            <span className="command-list__name">{command}</span>
            <span className="command-list__description">
              {commandDescriptions[command]}
            </span>
          </div>
        ))}
      </div>
      <p className="output-note">
        Keyboard shortcuts: <span className="hint-key">Tab</span> autocomplete,{" "}
        <span className="hint-key">Up</span> and <span className="hint-key">Down</span>{" "}
        history navigation.
      </p>
    </section>
  );
}

function AboutOutput() {
  return (
    <section className="output-block">
      <p className="output-heading">Profile</p>
      <div className="output-grid">
        <InfoRow label="Name" value={profile.name} />
        <InfoRow label="Role" value={profile.role} />
        <InfoRow label="Location" value={profile.location} />
        <InfoRow
          label="GitHub"
          value={`${profile.githubSnapshot.publicRepos} public repos | ${profile.githubSnapshot.followers} followers | ${profile.githubSnapshot.following} following`}
        />
      </div>

      <p className="output-copy">{profile.summary}</p>

      <p className="output-heading">Experience</p>
      <div className="stack-list">
        {experience.map((job) => (
          <article className="panel-card" key={`${job.company}-${job.period}`}>
            <p className="panel-card__title">
              {job.title} @ {job.company}
            </p>
            <p className="panel-card__meta">
              {job.mode} | {job.period}
            </p>
            <div className="bullet-list">
              {job.highlights.map((highlight) => (
                <p key={highlight}>- {highlight}</p>
              ))}
            </div>
          </article>
        ))}
      </div>

      <p className="output-heading">Education</p>
      <div className="stack-list">
        {education.map((item) => (
          <article className="panel-card" key={item.degree}>
            <p className="panel-card__title">{item.degree}</p>
            <p className="panel-card__meta">
              {item.school} | {item.period}
            </p>
            <p>{item.note}</p>
          </article>
        ))}
      </div>

      <p className="output-heading">Certification</p>
      <div className="bullet-list">
        {certifications.map((certificate) => (
          <p key={certificate}>- {certificate}</p>
        ))}
      </div>
    </section>
  );
}

function ProjectsOutput() {
  return (
    <section className="output-block">
      <p className="output-heading">Selected GitHub projects</p>
      <p className="output-copy">
        These entries are pulled from the current public GitHub profile and paired with
        live links where available.
      </p>
      <div className="stack-list">
        {projects.map((project) => (
          <article className="project-card" key={project.name}>
            <div className="project-card__header">
              <div>
                <p className="project-card__title">{project.name}</p>
                <p className="project-card__meta">
                  {project.language} | Updated {project.updated}
                </p>
              </div>
              <div className="project-card__links">
                <a href={project.repoUrl} target="_blank" rel="noreferrer">
                  repo
                </a>
                {project.liveUrl ? (
                  <a href={project.liveUrl} target="_blank" rel="noreferrer">
                    live
                  </a>
                ) : null}
              </div>
            </div>
            <p className="project-card__summary">{project.summary}</p>
          </article>
        ))}
      </div>
    </section>
  );
}

function SkillsOutput() {
  return (
    <section className="output-block">
      <p className="output-heading">Technical skills</p>
      <div className="stack-list">
        {skillGroups.map((group) => (
          <article className="panel-card" key={group.label}>
            <p className="panel-card__title">{group.label}</p>
            <div className="tag-list">
              {group.items.map((item) => (
                <span className="tag" key={item}>
                  {item}
                </span>
              ))}
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}

function ContactOutput() {
  return (
    <section className="output-block">
      <p className="output-heading">Contact</p>
      <div className="stack-list">
        {contactLinks.map((item) => (
          <article className="panel-card" key={item.label}>
            <p className="panel-card__title">{item.label}</p>
            <a className="contact-link" href={item.href} target="_blank" rel="noreferrer">
              {item.value}
            </a>
          </article>
        ))}
      </div>
      <p className="output-note">Current location: {profile.location}</p>
    </section>
  );
}

function UnknownOutput({ attemptedCommand }: { attemptedCommand: string }) {
  return (
    <section className="output-block">
      <p className="output-heading">Command not found</p>
      <p className="output-copy">
        <span className="inline-code">{attemptedCommand}</span> is not a supported
        command. Try <span className="inline-code">'help'</span> to see the available
        options.
      </p>
    </section>
  );
}

function InfoRow({ label, value }: { label: string; value: string }) {
  return (
    <p className="info-row">
      <span className="info-row__label">{label}:</span> {value}
    </p>
  );
}
