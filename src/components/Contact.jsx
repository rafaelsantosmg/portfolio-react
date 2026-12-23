import { profile } from "../data";

export default function Contact() {
  return (
    <section className="section wrap contact" id="contato">
      <div className="section-head">
        <p className="eyebrow">Contato</p>
        <h2>Se o desafio envolve produto, operação ou integração, vamos conversar.</h2>
      </div>

      <div className="contact-grid">
        <a className="contact-card" href={`mailto:${profile.email}`}>
          <span>E-mail</span>
          <strong>{profile.email}</strong>
        </a>
        <a className="contact-card" href={profile.whatsapp} target="_blank" rel="noreferrer">
          <span>WhatsApp</span>
          <strong>{profile.phone}</strong>
        </a>
        <a className="contact-card" href={profile.linkedin} target="_blank" rel="noreferrer">
          <span>LinkedIn</span>
          <strong>/in/rafaelsantosmg</strong>
        </a>
        <a className="contact-card" href={profile.github} target="_blank" rel="noreferrer">
          <span>GitHub</span>
          <strong>@rafaelsantosmg</strong>
        </a>
      </div>
    </section>
  );
}
