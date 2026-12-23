import penavermelha from "../assets/penavermelha.png";
import { projects } from "../data";

export default function Projects() {
  return (
    <section className="section wrap" id="projetos">
      <div className="section-head">
        <p className="eyebrow">Projetos</p>
        <h2>Trabalhos públicos e cases que mostram o tipo de problema que eu resolvo.</h2>
      </div>

      <div className="project-grid">
        {projects.map((project) => (
          <article className="project-card" key={project.name}>
            <div
              className="project-visual"
              style={{ "--accent": project.accent }}
            >
              {project.image === "penavermelha" ? (
                <img src={penavermelha} alt="" />
              ) : (
                <span>{project.name.slice(0, 2)}</span>
              )}
            </div>
            <p className="project-kind">{project.kind}</p>
            <h3>{project.name}</h3>
            <p>{project.description}</p>
            <ul className="chips compact">
              {project.stack.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>
            <div className="project-links">
              <a href={project.href} target="_blank" rel="noreferrer">
                {project.kind === "Case profissional" ? "Ver no LinkedIn" : "Abrir projeto"}
              </a>
              {project.repo && project.repo !== project.href && (
                <a href={project.repo} target="_blank" rel="noreferrer">
                  Repositório
                </a>
              )}
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}
