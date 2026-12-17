import { useEffect, type MouseEvent } from "react";
import agroAI from "@/assets/project-agroai.jpg";
import medicalChatbot from "@/assets/project-medibot.jpg";
import profilePhoto from "@/assets/profile-photo.jpg";
import speechAnalysis from "@/assets/project-speech.jpg";
import "./portfolio.css";

function revealSection(hash: string) {
  const section = document.getElementById(hash.slice(1));
  if (section instanceof HTMLDetailsElement) {
    section.open = true;
  }
  return section;
}

function openFeaturedProject(event: MouseEvent<HTMLAnchorElement>) {
  revealSection(event.currentTarget.hash);
}

const Index = () => {
  useEffect(() => {
    const revealFromHash = () => revealSection(window.location.hash);
    revealFromHash()?.scrollIntoView();
    window.addEventListener("hashchange", revealFromHash);
    return () => window.removeEventListener("hashchange", revealFromHash);
  }, []);

  return (
    <div className="portfolio" id="top">
      <a className="skip" href="#main">Skip to content</a>
      <header className="masthead wrap">
        <a className="monogram" href="#top" aria-label="Pandiri Jaswanth Kumar, home">JK<span>.</span></a>
        <nav aria-label="Main navigation">
          <a href="#work">Work</a>
          <a href="#about">About</a>
          <a className="nav-contact" href="#contact">Contact <span aria-hidden="true">↗</span></a>
        </nav>
      </header>
      <main id="main" tabIndex={-1}>
        <section id="home" className="hero wrap" aria-labelledby="hero-title">
          <div className="hero-copy">
            <p className="label hero-label"><span></span> Data science · Applied AI</p>
            <h1 id="hero-title"><span className="surname">Pandiri</span> Jaswanth<br /> Kumar<span className="period">.</span></h1>
            <p className="hero-description">I’m a data science student building with machine learning, NLP, and data.</p>
            <div className="hero-actions">
              <a className="button" href="#work">Explore my work <span aria-hidden="true">↓</span></a>
              <a className="button button-secondary" href={`${import.meta.env.BASE_URL}pandiri-jaswanth-kumar-resume.pdf`} download="Pandiri-Jaswanth-Kumar-Resume.pdf">Download CV <span aria-hidden="true">↓</span></a>
            </div>
          </div>
          <figure className="portrait">
            <div className="portrait-frame"><img src={profilePhoto} alt="Pandiri Jaswanth Kumar" fetchPriority="high" /></div>
            <figcaption><span>Jaswanth Kumar</span><span>Manipal Institute of Technology</span></figcaption>
          </figure>
        </section>
        <section className="work" id="work" aria-labelledby="work-title">
          <div id="projects" className="wrap section-pad">
            <div className="section-head">
              <div><p className="label">Portfolio</p><h2 id="work-title">Selected work<span>.</span></h2></div>
              <p>Projects in language models, speech analysis and precision agriculture.</p>
            </div>
            <div className="featured">
                <article className="feature">
                  <a href="#project-1" onClick={openFeaturedProject} aria-label="Read about Medical Chatbot">
                    <img src={medicalChatbot} alt="" loading="lazy" />
                    <div className="feature-caption"><div><p className="label">AI &amp; language</p><h3>Medical Chatbot</h3></div><span aria-hidden="true">↗</span></div>
                  </a>
                </article>
                <article className="feature">
                  <a href="#project-5" onClick={openFeaturedProject} aria-label="Read about AI-Powered Speech Analysis">
                    <img src={speechAnalysis} alt="" loading="lazy" />
                    <div className="feature-caption"><div><p className="label">Natural language processing</p><h3>AI-Powered Speech Analysis</h3></div><span aria-hidden="true">↗</span></div>
                  </a>
                </article>
            </div>
            <h3 className="index-heading">Project index</h3>
            <div className="project-list">
              <details className="project" id="project-1">
                <summary>
                  <span className="project-index">01</span>
                  <span className="project-title">Medical Chatbot</span>
                  <span className="project-category">AI &amp; language</span>
                  <span className="project-toggle" aria-hidden="true"></span>
                </summary>
                <div className="project-body">
                  <img src={medicalChatbot} alt="" loading="lazy" />
                  <div>
                    <p className="project-intro">A retrieval-augmented Q&amp;A assistant that looks up relevant passages in a medical reference PDF before generating an answer.</p>
                    <p>Built a pipeline for PDF extraction, text chunking, embeddings and similarity search. A Flask interface sends each question through the retrieval chain and displays the generated response.</p>
                    <dl><dt>Role</dt><dd>AI/ML Engineer &amp; Full-Stack Developer</dd><dt>Tools</dt><dd>Python · LangChain · Pinecone · Groq · Flask</dd><dt>Source</dt><dd><a href="https://github.com/JaswanthhKumar22/Medical-chatbot"><u>View on GitHub</u></a></dd></dl>
                  </div>
                </div>
              </details>
              <details className="project" id="project-5">
                <summary>
                  <span className="project-index">02</span>
                  <span className="project-title">AI-Powered Speech Analysis</span>
                  <span className="project-category">Natural language processing</span>
                  <span className="project-toggle" aria-hidden="true"></span>
                </summary>
                <div className="project-body">
                  <img src={speechAnalysis} alt="" loading="lazy" />
                  <div>
                    <p className="project-intro">A pipeline that turns audio into transcripts and analyzes sentiment and key topics.</p>
                    <p>Combined transcription, sentiment analysis and key phrase extraction into reports for speech coaching.</p>
                    <dl><dt>Role</dt><dd>NLP Engineer</dd><dt>Tools</dt><dd>Python · Transformers · Speech Recognition · Flask</dd></dl>
                  </div>
                </div>
              </details>
              <details className="project" id="project-7">
                <summary>
                  <span className="project-index">03</span>
                  <span className="project-title">AgroAI</span>
                  <span className="project-category">Applied machine learning</span>
                  <span className="project-toggle" aria-hidden="true"></span>
                </summary>
                <div className="project-body">
                  <img src={agroAI} alt="" loading="lazy" />
                  <div>
                    <p className="project-intro">A multilingual farming dashboard for crop recommendations, yield estimates and leaf disease classification.</p>
                    <p>Combined crop, yield and leaf-image models with a rule-based farming advisory system.</p>
                    <dl><dt>Role</dt><dd>ML Engineer &amp; Full-Stack Developer</dd><dt>Tools</dt><dd>Flask · TensorFlow · scikit-learn · Pandas</dd></dl>
                  </div>
                </div>
              </details>
            </div>
          </div>
        </section>
        <section className="about wrap section-pad" id="about" aria-labelledby="about-title">
          <div>
            <p className="label">About me</p>
            <h2 id="about-title">Curious<br />by nature<span>.</span></h2>
            <p className="about-intro">I’m pursuing a B.Tech in Data Science at Manipal Institute of Technology, with an expected graduation in 2027. I’m interested in semantic search, language models and building applications that put data to work.</p>
          </div>
          <div className="about-details">
            <h3>Experience</h3>
            <ul className="experience">
              <li><strong>FlyRank AI</strong><span>Machine Learning Intern</span><p>Built reproducible ML pipelines for search and analytics, including semantic embeddings and intent classification.</p></li>
              <li><strong>Suvidha Foundation</strong><span>Machine Learning Intern</span><p>Developed and evaluated predictive models and worked with Transformer-based NLP.</p></li>
            </ul>
            <h3 id="open-source">Open source</h3>
            <ul className="experience">
              <li>
                <strong>PyTorch</strong>
                <span>Custom operator validation · Landed on main</span>
                <p>Added a clearer error when <code>torch.library.custom_op</code> receives an explicit schema without a list of mutated arguments. Updated the docstring and added a regression test.</p>
                <p><a href="https://github.com/pytorch/pytorch/commit/66fe9671648b2a38b5572714cceda22f50a77c4c"><u>Commit 66fe967</u></a> · <a href="https://github.com/pytorch/pytorch/pull/208339"><u>Pull request #208339</u></a> · <a href="https://github.com/pytorch/pytorch/issues/208044"><u>Issue #208044</u></a></p>
              </li>
            </ul>
            <h3>Tools and skills</h3>
            <ul className="skills"><li>Python</li><li>SQL</li><li>scikit-learn</li><li>LangChain</li><li>RAG</li><li>Pandas</li><li>Flask</li><li>REST APIs</li><li>Exploratory analysis</li></ul>
          </div>
        </section>
      </main>
      <footer id="contact">
        <div className="wrap section-pad">
          <p className="label">Contact</p>
          <h2>Let’s talk<span>.</span></h2>
          <a className="email" href="mailto:pandirijaswanthkumar@gmail.com">pandirijaswanthkumar@gmail.com <span aria-hidden="true">↗</span></a>
          <div className="footer-links">
            <div><a href="https://github.com/JaswanthhKumar22">GitHub ↗</a><a href="https://linkedin.com/in/jaswanthkumara0b04a284">LinkedIn ↗</a></div>
            <a href="#top">Back to top ↑</a>
          </div>
        </div>
      </footer>
    </div>
  );
};

export default Index;
