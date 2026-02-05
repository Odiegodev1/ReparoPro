import { ResumeData } from "@/app/type/resume";

interface Props {
  data: ResumeData;
}

export function CVATS({ data }: Props) {
  const { personalInfo, summary, experiences, education, skills } = data;

  return (
    <div
      id="cv-pdf"
      style={{
        /* TAMANHO A4 */
        width: "794px",
        minHeight: "1123px",
        padding: "40px",
        boxSizing: "border-box",

        /* RESET TOTAL (REMOVE TAILWIND / CSS GLOBAL) */
        all: "initial",
        display: "block",

        /* ESTILO BASE SEGURO */
        backgroundColor: "#ffffff",
        color: "#000000",
        fontFamily: "Arial, Helvetica, sans-serif",
      }}
    >
      {/* HEADER */}
      <header style={{ marginBottom: "24px" }}>
        <h1
          style={{
            fontSize: "28px",
            fontWeight: "700",
            margin: "0 0 6px 0",
            color: "#000000",
          }}
        >
          {personalInfo.fullName}
        </h1>

        <p style={{ fontSize: "13px", margin: 0, color: "#000000" }}>
          {personalInfo.email} • {personalInfo.phone} • {personalInfo.location}
        </p>

        <p style={{ fontSize: "13px", margin: 0, color: "#000000" }}>
          {personalInfo.linkedin}
          {personalInfo.portfolio ? ` • ${personalInfo.portfolio}` : ""}
        </p>
      </header>

      {/* SUMMARY */}
      <section style={{ marginBottom: "20px" }}>
        <h2
          style={{
            fontSize: "16px",
            fontWeight: "600",
            marginBottom: "6px",
            color: "#000000",
          }}
        >
          Resumo Profissional
        </h2>

        <p
          style={{
            fontSize: "14px",
            lineHeight: "1.5",
            margin: 0,
            color: "#000000",
          }}
        >
          {summary}
        </p>
      </section>

      {/* EXPERIENCE */}
      <section style={{ marginBottom: "20px" }}>
        <h2
          style={{
            fontSize: "16px",
            fontWeight: "600",
            marginBottom: "8px",
            color: "#000000",
          }}
        >
          Experiência Profissional
        </h2>

        {experiences.map((exp) => (
          <div key={exp.id} style={{ marginBottom: "12px" }}>
            <p
              style={{
                fontSize: "14px",
                fontWeight: "600",
                margin: 0,
                color: "#000000",
              }}
            >
              {exp.position} — {exp.company}
            </p>

            <p
              style={{
                fontSize: "12px",
                margin: "2px 0 4px 0",
                color: "#000000",
              }}
            >
              {exp.startDate} – {exp.endDate}
            </p>

            <p
              style={{
                fontSize: "14px",
                lineHeight: "1.4",
                margin: 0,
                color: "#000000",
              }}
            >
              {exp.description}
            </p>
          </div>
        ))}
      </section>

      {/* EDUCATION */}
      <section style={{ marginBottom: "20px" }}>
        <h2
          style={{
            fontSize: "16px",
            fontWeight: "600",
            marginBottom: "8px",
            color: "#000000",
          }}
        >
          Formação
        </h2>

        {education.map((edu) => (
          <div key={edu.id} style={{ marginBottom: "10px" }}>
            <p
              style={{
                fontSize: "14px",
                fontWeight: "600",
                margin: 0,
                color: "#000000",
              }}
            >
              {edu.degree} — {edu.institution}
            </p>

            <p
              style={{
                fontSize: "12px",
                margin: "2px 0 0 0",
                color: "#000000",
              }}
            >
              {edu.startDate} – {edu.endDate}
            </p>
          </div>
        ))}
      </section>

      {/* SKILLS */}
      <section>
        <h2
          style={{
            fontSize: "16px",
            fontWeight: "600",
            marginBottom: "8px",
            color: "#000000",
          }}
        >
          Habilidades
        </h2>

        <ul
          style={{
            fontSize: "14px",
            paddingLeft: "18px",
            margin: 0,
            listStyleType: "disc",
            color: "#000000",
          }}
        >
          {skills.map((skill) => (
            <li
              key={skill.id}
              style={{ marginBottom: "4px", color: "#000000" }}
            >
              {skill.name}
            </li>
          ))}
        </ul>
      </section>
    </div>
  );
}
