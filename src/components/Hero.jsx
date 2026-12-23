import avatar from "../assets/avatar.jpg";
import { highlights, profile } from "../data";

export default function Hero() {
  return (
    <section className="hero wrap" id="topo">
      <div className="hero-copy">
        <p className="eyebrow">Disponível para novos projetos · {profile.location}</p>
        <h1>
          {profile.name}
          <span>Full Stack com produto, operação e entrega.</span>
        </h1>
        <p className="lede">
          Construo software de ponta a ponta: interface acessível, back-end sólido e
          automações que tiram trabalho repetitivo do caminho. Hoje atuo com React,
          Next.js, Angular, PHP/Laravel e integração de IA.
        </p>
        <div className="hero-actions">
          <a className="btn primary" href="#projetos">
            Ver projetos
          </a>
          <a className="btn ghost" href={profile.linkedin} target="_blank" rel="noreferrer">
            LinkedIn
          </a>
        </div>
        <ul className="hero-stats">
          {highlights.map((item) => (
            <li key={item.label}>
              <strong>{item.value}</strong>
              <span>{item.label}</span>
            </li>
          ))}
        </ul>
      </div>

      <figure className="hero-photo">
        <img src={avatar} alt={`Foto de ${profile.name}`} />
        <figcaption>
          React · Next.js · Angular
          <br />
          PHP · Laravel · C#
        </figcaption>
      </figure>
    </section>
  );
}
