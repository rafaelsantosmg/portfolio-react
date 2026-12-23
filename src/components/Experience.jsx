import { education, experiences } from "../data";

export default function Experience() {
  return (
    <section className="section wrap" id="experiencia">
      <div className="section-head">
        <p className="eyebrow">Experiência</p>
        <h2>Do primeiro emprego em produto até sistemas internos e autoatendimento.</h2>
      </div>

      <ol className="timeline">
        {experiences.map((job) => (
          <li key={`${job.company}-${job.period}`}>
            <p className="period">{job.period}</p>
            <div>
              <h3>
                {job.role}
                <span>{job.company}</span>
              </h3>
              <p>{job.summary}</p>
              {job.points.length > 0 && (
                <ul>
                  {job.points.map((point) => (
                    <li key={point}>{point}</li>
                  ))}
                </ul>
              )}
            </div>
          </li>
        ))}
      </ol>

      <div className="education">
        <h3>Formação</h3>
        <ul>
          {education.map((item) => (
            <li key={item.title}>
              <strong>{item.title}</strong>
              <span>
                {item.place} · {item.period}
              </span>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
