import { Navbar } from "../components/Navs";
import testImage from '../assets/test.png';
import tesisaToga from "../assets/tesisa-toga.svg";
import tasksIcon from "../assets/icons/tasks.svg";
import announcementsIcon from "../assets/icons/announcements.svg";
import resourcesIcon from "../assets/icons/resources.svg";
import collaborationIcon from "../assets/icons/collaboration.svg";
import accountIcon from "../assets/icons/account.svg";
import workspaceIcon from "../assets/icons/workspace.svg";
import teamIcon from "../assets/icons/team.svg";
import progressIcon from "../assets/icons/progress.svg";
import "../styles/LandingPage2.css";

const LandingPage2 = () => {
  return (
    <>
      <Navbar />

      <main className="main" id="home">
        <section className="hero">
          <div className="content">
            <h1 className="meet"><b>Thesis work, in sync.</b></h1>
            <h2 className="members">One team. One clear direction.</h2>
            <p className="collab-para">
              Plan. Collaborate. Move forward.
            </p>
            <p className="para">
              Bring tasks, deadlines, resources, and team updates into one focused
              workspace. Keep every contributor accountable and turn each milestone
              into visible progress.
            </p>
            <div className="landing-btn">
              <button className="landing-get-started">
                Get Started <span aria-hidden="true">→</span>
              </button>
              <button className="landing-learn-more">Learn More</button>
            </div>
          </div>

          <div className="sidebar">
            <img
              src={testImage}
              alt="TESISA dashboard preview"
              className="hero-image"
            />
          </div>
        </section>

        <section className="features" id="features">
          <div className="section-heading">
            <h4>Features</h4>
            <h1>What tesisa offers</h1>
            <p>Everything you need to manage you thesis, all in one place.</p>
          </div>

          <div className="feature-grid">
            <article className="feature-card">
              <span className="feature-icon blue"><img src={tasksIcon} alt="Tasks icon" /></span>
              <h4>Tasks</h4>
              <p>Track your thesis tasks, set deadlines, and manage your progress.</p>
            </article>
            <article className="feature-card">
              <span className="feature-icon violet"><img src={announcementsIcon} alt="Announcements icon" /></span>
              <h4>Announcements</h4>
              <p>Stay updated with the important messages from your team or adviser.</p>
            </article>
            <article className="feature-card">
              <span className="feature-icon green"><img src={resourcesIcon} alt="Resources icon" /></span>
              <h4>Resources</h4>
              <p>Organize and access research papers, refereces, and other files.</p>
            </article>
            <article className="feature-card">
              <span className="feature-icon amber"><img src={collaborationIcon} alt="Collaboration icon" /></span>
              <h4>Collaboration</h4>
              <p>Work with your team, share updates, and achieve your goals together.</p>
            </article>
          </div>

          <div className="get-started" id="getStarted">
            <div className="section-heading">
              <h4>HOW IT WORKS?</h4>
              <h1>Simple Steps to Get Started</h1>
              <p>Get up and running in just a few steps and start collaborating with your team.</p>
            </div>

            <div className="steps-grid">
              <article className="step-card">
                <span className="step-icon blue"><img src={accountIcon} alt="Create an Account icon" /></span>
                <h4>1. Create an Account</h4>
                <p>Sign up with your approved student credentials.</p>
              </article>
              <article className="step-card">
                <span className="step-icon violet"><img src={workspaceIcon} alt="Access Your Workspace icon" /></span>
                <h4>2. Access Your Workspace</h4>
                <p>Log in and get into your thesis workspace.</p>
              </article>
              <article className="step-card">
                <span className="step-icon green"><img src={teamIcon} alt="Collaborate With Team icon" /></span>
                <h4>3. Collaborate With Team</h4>
                <p>Share updates, assign tasks, and work together.</p>
              </article>
              <article className="step-card">
                <span className="step-icon amber"><img src={progressIcon} alt="Track Progress icon" /></span>
                <h4>4. Track Progress</h4>
                <p>Monitor deadlines, submissions, and your overall progress.</p>
              </article>
            </div>
          </div>
        </section>

        <section className="about" id="about">
          <div className="about-copy">
            <h4>About Tesisa</h4>
            <h1 className="about-title"><b>Meet Tesisa,</b></h1>
            <p>
              Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat. Duis aute irure dolor in reprehenderit in voluptate velit esse cillum dolore eu fugiat nulla pariatur.
            </p>
          </div>
        </section>

        <section className="cta">
          <h2>Ready to Organize Your Thesis?</h2>
          <p>Bring your research and collaboration into one workspace.</p>
          <button className="landing-get-started">
            Get Started <span aria-hidden="true">→</span>
          </button>
        </section>
      </main>

      <footer className="footer">
        <div className="footer-inner">
          <div className="footer-brand-block">
            <a className="footer-brand" href="#home" aria-label="TESISA home">
              <img src={tesisaToga} alt="" />
              <span>TESISA</span>
            </a>
            <p>Thesis collaboration made organized.</p>
          </div>
          <nav className="footer-nav" aria-label="Footer navigation">
            <a href="#about">About</a>
            <span aria-hidden="true">|</span>
            <a href="#features">Features</a>
            <span aria-hidden="true">|</span>
            <a href="#getStarted">Contact</a>
          </nav>
          <p className="copyright">© 2026 Tesisa. All rights reserved.</p>
        </div>
      </footer>
    </>
  );
};

export default LandingPage2;
