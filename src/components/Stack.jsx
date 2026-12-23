import { stackGroups } from "../data";

export default function Stack() {
  return (
    <section className="section wrap" id="stack">
      <div className="section-head">
        <p className="eyebrow">Stack</p>
        <h2>Ferramentas que uso para tirar produto do papel.</h2>
      </div>
      <div className="stack-grid">
        {stackGroups.map((group) => (
          <article className="panel" key={group.title}>
            <h3>{group.title}</h3>
            <ul className="chips">
              {group.items.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>
          </article>
        ))}
      </div>
    </section>
  );
}
