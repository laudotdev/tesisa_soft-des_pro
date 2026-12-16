import React from "react";
import ImgHelper from "../helper-image/ImgHelper.tsx";
import "../styles/LandingPage.css";

function LandingPage() {
  return (
    <>
      <header>
        {/* <h1>this is the landingpage</h1> */}
        <h2>
          Tesis<span>a.</span>
        </h2>

        <nav className="nav-bars">
          <ul>
            <li>Home</li>
            <li>Features</li>
            <li>About</li>
          </ul>
        </nav>
        <button className="landing-login">Login</button>
        <button className="landing-signup">Signup</button>
      </header>
      <main>
        <section className="home" id="home">
          <h3>Meet Tesisa,</h3>
          <h3>Make the members, accountable.</h3>
          <p>Collaborate, Organize, Track Progress.</p>"
          <p>
            Lorem ipsum dolor sit amet, consectetur adipisicing elit. Temporibus
            sit tempore nobis libero culpa quisquam voluptas corrupti eum
            inventore excepturi, reiciendis odio itaque tempora, veritatis hic!
            Debitis reiciendis architecto eaque exercitationem dicta? Beatae
            obcaecati laboriosam a quam? Nesciunt alias placeat cum unde atque
            perferendis quos vitae ullam aut maiores. Beatae!
          </p>
          <ImgHelper />
          <button className="landing-get-started">Get Started</button>
          <button className="landing-learn-more">Learn More</button>
        </section>

        <section className="features" id="features">
          <h4>Features</h4>
          <h1>What tesisa offers</h1>
          <p>Everything you need to manage you thesis, all in one place.</p>
          <div className="features-offer">
            <h4>Tasks</h4>
            <p>
              Track your thesis tasks, set deadlines, and manage your progress.
            </p>
          </div>
          <div className="features-offer">
            <h4>Announcements</h4>
            <p>
              Stay updated with the important messages from your team or
              adviser.
            </p>
          </div>
          <div className="features-offer">
            <h4>Resources</h4>
            <p>
              Organize and access research papers, refereces, and other files.
            </p>
          </div>
          <div className="features-offer">
            <h4>Collaboration</h4>
            <p>
              Work with your team, share updates, and achieve your goals
              together.
            </p>
          </div>
          <div className="get-started" id="getStarted">
            <h4>HOW IT WORKS?</h4>
            <h1>Simple Steps to Get Started</h1>
            <p>
              Get up and running in just a few steps and start collaborating
              with your team.
            </p>
            <h4>1. Create an Account</h4>
            <p>Sign up with your approved student credentials.</p>
            <h4>2. Access Your Workspace</h4>
            <p>Log in and get into your thesis workspace.</p>
            <h4>3. Collaborate With Team</h4>
            <p>Share updates, assign tasks, and work together.</p>
            <h4>4. Track Progress</h4>
            <p>Monitor deadlines, submissions, and your overall progress.</p>
          </div>
        </section>

        <section className="about" id="about">
          <h4>ABOUT TESISA</h4>
          <h1>Built for Thesis Collaboration</h1>
          <p>
            Lorem ipsum dolor sit amet, consectetur adipisicing elit. Temporibus
            sit tempore nobis libero culpa quisquam voluptas corrupti eum
            inventore excepturi, reiciendis odio itaque tempora, veritatis hic!
            Debitis reiciendis architecto eaque exercitationem dicta? Beatae
            obcaecati laboriosam a quam? Nesciunt alias placeat cum unde atque
            perferendis quos vitae ullam aut maiores. Beatae!
          </p>
        </section>

        <section>
          <h4>Ready to Organize Your Thesis?</h4>
          <p>Bring your research and ccollaboration into one workspace.</p>
          <button>Get Started</button>
        </section>
      </main>

      <footer>
        <nav>
          <ul>
            <li>Home</li>
            <li>Features</li>
            <li>About</li>
          </ul>
        </nav>
        <p>&copy; 2026 Tesisa. All rights reserved.</p>
      </footer>
    </>
  );
}

export default LandingPage;
