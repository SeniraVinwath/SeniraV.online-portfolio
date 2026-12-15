import { skills } from '../../Data';
import './skills.css';

const Skills = () => (
  <section className="skills section" id="skills">
    <h2 className="section__title text-cs">Professional Skills</h2>
    <p className="section__subtitle">
      Tools in <span>Practice</span>
    </p>

    <div className="skills__container container grid">
      {skills.map(({ id, name, description, tools }) => (
        <article className="skills__item" key={id}>
          <h3 className="skills__name">{name}</h3>
          <p className="skills__description">{description}</p>
          <ul className="skills__tools" aria-label={'Tools and methods for ' + name}>
            {tools.map((tool) => <li key={tool}>{tool}</li>)}
          </ul>
        </article>
      ))}
    </div>
  </section>
);

export default Skills;
