import React, { useState } from 'react';
import s from './Home.module.css';
import projetos from '../../data/projetos';

import foto from '../../img/design/foto.png';
import curly from '../../img/design/vaadin-curly-brackets.svg';
import code from '../../img/design/vaadin-code.svg';
import cursor from '../../img/design/vaadin-cursor.svg';
import envelope from '../../img/design/el-envelope.svg';
import phone from '../../img/design/vaadin-phone.svg';

import webApps from '../../img/design/web-apps.png';
import mobileApps from '../../img/design/mobile-apps.png';
import desktopPrograms from '../../img/design/desktop-programs.png';
import medicalRecords from '../../img/design/medical-records.png';
import ecommerce from '../../img/design/ecommerce.png';
import blogClones from '../../img/design/blog-clones.png';
import mediaServices from '../../img/design/media-services.png';
import games from '../../img/design/games.svg';

import django from '../../img/design/logos-django-icon.svg';
import python from '../../img/design/logos-python.svg';
import mysql from '../../img/design/logos-mysql.svg';
import postgresql from '../../img/design/logos-postgresql.svg';
import angular from '../../img/design/logos-angular-icon.svg';
import laravel from '../../img/design/logos-laravel.svg';
import react from '../../img/design/logos-react.svg';
import php from '../../img/design/logos-php.svg';
import aws from '../../img/design/logos-aws.svg';
import mongodb from '../../img/design/logos-mongodb-icon.svg';
import javascript from '../../img/design/logos-javascript.svg';
import java from '../../img/design/logos-java.svg';
import cLang from '../../img/design/logos-c.svg';

const EMAIL = 'amarallucas@id.uff.br';

const EXPERIENCE = [
  { role: 'Software Developer', org: 'AFR — rehabilitation institution', when: '2022 – present',
    what: 'Healthcare systems in Django and Flask (electronic medical records, records archive, medical department app) for an organization with 7,000 patients in treatment.' },
  { role: 'Security Analyst Intern', org: 'PrimeUp', when: '2022',
    what: 'Integrated data from Petrobras offshore platforms into the IBM QRadar SIEM through its API, in a Scrum team.' },
  { role: 'Data Engineer', org: 'Fiocruz', when: '2021 – 2022',
    what: 'ETL pipelines on Azure and AWS merging two research laboratories and a maternity hospital into one searchable database.' },
  { role: 'React Native Developer', org: 'LMDC Lab, UFF · Petrobras partnership', when: '2020 – 2021',
    what: 'Features for Nipce, a mobile application built for Petrobras.' },
  { role: 'Support & Systems Analyst', org: 'Prognum', when: '2019 – 2021',
    what: 'Fixed defects in mortgage-financing software used by banks and automated regression tests with Selenium.' },
];

const EDUCATION = [
  { role: 'PhD in Computer Science', org: 'Universidade Federal Fluminense (UFF)', when: '2026 – present',
    what: 'Algorithms and Optimization: quantum algorithms and distributed quantum computing.' },
  { role: 'MSc in Computer Science', org: 'Universidade Federal Fluminense (UFF)', when: '2023 – 2025',
    what: 'Dissertation: Efficient Simulation of Sparse Hamiltonians and Application to Quantum Linear System Solving. CNPq scholarship.' },
  { role: 'BSc in Computer Science', org: 'Universidade Federal Fluminense (UFF)', when: '2018 – 2022',
    what: 'Capstone: electronic medical-record system for AFR (Django, PostgreSQL).' },
];

const DOI = (id) => `https://doi.org/10.29327/9786527230427-1.${id}`;

const PUBLICATIONS = [
  { title: 'A Cost Model for Noisy Quantum Hardware', venue: 'CBCTQ 2026 Proceedings · full paper (co-author)', when: '2026', link: DOI(1532983) },
  { title: 'Middleware Architecture for Hybrid Quantum-Classical Computing', venue: 'CBCTQ 2026 Proceedings · full paper (co-author)', when: '2026', link: DOI(1535038) },
  { title: 'Optimizing Data Placement for Quantum Hybrid Workflows', venue: 'CBCTQ 2026 Proceedings · full paper (co-author)', when: '2026', link: DOI(1533318) },
  { title: 'Explicit Sparse Hamiltonian Simulation as a Subroutine for HHL', venue: 'Springer Nature journal · under review', when: '2026' },
  { title: 'Towards a More Feasible Quantum Speedup for Solving Linear Systems Problems with Quantum Simulation', venue: 'SBPO — Brazilian Symposium on Operations Research', when: '2025' },
];

function Publications({ items }) {
  return (
    <ol className={s.tl}>
      {items.map((p) => (
        <li key={p.title}>
          <div className={s.tlHead}>
            <h4>{p.link ? <a href={p.link} target="_blank" rel="noreferrer">{p.title}</a> : p.title}</h4>
            <span className={s.tlWhen}>{p.when}</span>
          </div>
          <p className={s.tlOrg}>{p.venue}</p>
        </li>
      ))}
    </ol>
  );
}

function Timeline({ items }) {
  return (
    <ol className={s.tl}>
      {items.map((i) => (
        <li key={i.role + i.when}>
          <div className={s.tlHead}>
            <h4>{i.role}</h4>
            <span className={s.tlWhen}>{i.when}</span>
          </div>
          <p className={s.tlOrg}>{i.org}</p>
          <p className={s.tlWhat}>{i.what}</p>
        </li>
      ))}
    </ol>
  );
}

function Logos({ items, row }) {
  return (
    <div className={row ? s.logosRow : s.logos}>
      {items.map(([src, alt]) => <img key={alt} src={src} alt={alt} title={alt} />)}
    </div>
  );
}

function ContactForm() {
  const [subject, setSubject] = useState('');
  const [email, setEmail] = useState('');
  const [description, setDescription] = useState('');

  // GitHub Pages has no backend: SEND opens the visitor's email app with the message filled in.
  const send = (e) => {
    e.preventDefault();
    const body = `${description}\n\n— ${email}`;
    window.location.href = `mailto:${EMAIL}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
  };

  return (
    <form className={s.form} onSubmit={send}>
      <label htmlFor="subject">Subject:</label>
      <input id="subject" value={subject} onChange={(e) => setSubject(e.target.value)} required />
      <label htmlFor="email">Email:</label>
      <input id="email" type="email" value={email} onChange={(e) => setEmail(e.target.value)} required />
      <label htmlFor="description" className={s.full}>Description:</label>
      <textarea id="description" className={s.full} value={description} onChange={(e) => setDescription(e.target.value)} required />
      <button type="submit" className={s.send}>SEND</button>
    </form>
  );
}

function Home() {
  return (
    <main className={s.home}>
      {/* Right-hand timeline with section shortcuts */}
      <div className={s.timeline} aria-hidden="true">
        <span className={s.dot} />
        <span className={s.dot} />
      </div>

      <div className={s.band}>
        <section id="home" className={s.hero}>
          <div className={s.photoWrap}>
            <img src={curly} alt="" className={s.curly} aria-hidden="true" />
            <img src={foto} alt="Lucas Amaral" className={s.photo} />
          </div>
          <div className={s.welcome}>
            <img src={code} alt="" className={s.code} aria-hidden="true" />
            <h1>Welcome to my site!</h1>
            <p className={s.name}>My name is <b>Lucas Amaral.</b></p>
            <div className={s.bio}>
              <p>Computer Scientist from Universidade Federal Fluminense (UFF), with an MSc in quantum computing and now a PhD student in Algorithms and Optimization.</p>
              <p>Also a full-stack developer since 2019. In 2022 I started building a medical record system for a rehabilitation institution. Nowadays, I develop systems for healthcare, research and data engineering.</p>
              <p>I always choose to work with respect and communication to deliver quality products!</p>
            </div>
            <img src={cursor} alt="" className={s.cursor} aria-hidden="true" />
          </div>
        </section>
        <div className={s.nextWrap}>
          <a href="#work" className={s.pill}>Work ↓</a>
        </div>
      </div>

      <div className={s.band}>
        <section id="work" className={s.work}>
          <h2 className={s.workTitle}>I usually do this kind of work... check it out!</h2>
          <div className={s.workGrid}>
            <div className={s.workItem}>
              <img src={webApps} alt="" className={s.bigIcon} />
              <div>
                <h3>Web Applications</h3>
                <Logos items={[[django, 'Django'], [python, 'Python'], [mysql, 'MySQL'], [postgresql, 'PostgreSQL'], [angular, 'Angular'], [laravel, 'Laravel'], [react, 'React'], [php, 'PHP'], [aws, 'AWS']]} />
              </div>
            </div>

            <div className={s.box}>
              <a href="#/projeto/sag-afr" className={s.boxItem}><img src={medicalRecords} alt="" /><span>Medical records system</span></a>
              <a href="https://github.com/Lucas-Amaral-Santos/blog-website-twitter" target="_blank" rel="noreferrer" className={s.boxItem}><img src={blogClones} alt="" /><span>Blog clones</span></a>
              <div className={s.boxItem}><img src={ecommerce} alt="" /><span>Ecommerce systems</span></div>
              <div className={s.boxItem}><img src={mediaServices} alt="" /><span>Media services</span></div>
            </div>

            <div className={s.workItem}>
              <img src={mobileApps} alt="" className={s.bigIcon} />
              <div>
                <h3>Mobile Applications</h3>
                <Logos row items={[[react, 'React Native'], [mysql, 'MySQL'], [mongodb, 'MongoDB'], [aws, 'AWS']]} />
              </div>
            </div>

            <div className={s.workItem}>
              <img src={desktopPrograms} alt="" className={s.bigIcon} />
              <div>
                <h3>Desktop programs</h3>
                <Logos row items={[[react, 'React'], [javascript, 'JavaScript'], [postgresql, 'PostgreSQL'], [mysql, 'MySQL']]} />
              </div>
            </div>

            <div className={s.workItem}>
              <img src={games} alt="" className={s.gamesIcon} />
              <div>
                <h3>Games</h3>
                <Logos row items={[[java, 'Java'], [cLang, 'C']]} />
                <p className={s.gameLinks}>
                  <a href="#/projeto/bug">BUG</a> · <a href="#/projeto/oglof">Oglof's Revenge</a>
                </p>
              </div>
            </div>
          </div>
        </section>
        <div className={s.nextWrap}>
          <a href="#projects" className={s.pill}>Projects ↓</a>
        </div>
      </div>

      <div className={s.band}>
        <section id="projects" className={s.projects}>
          <h2 className={s.sectionTitle}>Projects</h2>
          <div className={s.projectGrid}>
            {projetos.map((p) => (
              <a key={p.slug} href={`#/projeto/${p.slug}`} className={s.projectCard}>
                <h3>{p.titulo}</h3>
                <p>{p.subtitulo}</p>
                <span className={s.more}>See project →</span>
              </a>
            ))}
          </div>
        </section>
        <div className={s.nextWrap}>
          <a href="#experience" className={s.pill}>Experience ↓</a>
        </div>
      </div>

      <div className={s.band}>
        <section id="experience" className={s.experience}>
          <h2 className={s.sectionTitle}>Experience &amp; Education</h2>
          <div className={s.expGrid}>
            <div>
              <h3 className={s.expTitle}>Professional experience</h3>
              <Timeline items={EXPERIENCE} />
            </div>
            <div>
              <h3 className={s.expTitle}>Education</h3>
              <Timeline items={EDUCATION} />
              <h3 className={s.expTitle}>Publications</h3>
              <Publications items={PUBLICATIONS} />
            </div>
          </div>
          <div className={s.cvWrap}>
            <a href={`${process.env.PUBLIC_URL}/Lucas_Amaral_CV_EN.pdf`} target="_blank" rel="noreferrer" className={s.cvButton}>Download full CV (PDF)</a>
          </div>
        </section>
        <div className={s.nextWrap}>
          <a href="#contact" className={s.pill}>Contact ↓</a>
        </div>
      </div>

      <div className={s.band}>
        <section id="contact" className={s.contact}>
          <img src={envelope} alt="" className={s.envelope} aria-hidden="true" />
          <img src={phone} alt="" className={s.phone} aria-hidden="true" />
          <div className={s.contactInner}>
            <h2 className={s.contactTitle}>Hey there...<br />Get in touch!</h2>
            <ContactForm />
            <p className={s.altLinks}>
              <a href={`mailto:${EMAIL}`}>{EMAIL}</a> · <a href="https://www.linkedin.com/in/lucas-amaral-santos" target="_blank" rel="noreferrer">LinkedIn</a> · <a href="https://github.com/Lucas-Amaral-Santos" target="_blank" rel="noreferrer">GitHub</a> · <a href={`${process.env.PUBLIC_URL}/Lucas_Amaral_CV_EN.pdf`} target="_blank" rel="noreferrer">CV (PDF)</a>
            </p>
          </div>
        </section>
        <div className={s.nextWrap}>
          <a href="#home" className={s.pill}>Top ↑</a>
        </div>
      </div>
    </main>
  );
}

export default Home;
