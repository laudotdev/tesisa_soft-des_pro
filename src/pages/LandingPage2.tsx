import { Navbar } from "../components/Navs";
import testImage from '../assets/test.png';
// import ImgHelper from "../helper-image/ImgHelper";
import "../styles/LandingPage2.css";

const LandingPage2 = () => {
  return (
    <>
      <header className="header">
        <Navbar />
      </header>

      <main className="main">
        <section className="hero">
          <div className="content">
            <h1 className="meet"><b>Meet Tesisa,</b></h1>
            <h2 className="members">Members should be, accountable.</h2>
            <p className="collab-para">
              Collaborate, Organize, Track Progress.
            </p>
            <p className="para">
              Lorem ipsum dolor sit amet, consectetur adipisicing elit.
              Temporibus sit tempore nobis libero culpa quisquam voluptas
              corrupti eum inventore excepturi, reiciendis odio itaque tempora,
              veritatis hic! Debitis reiciendis architecto eaque exercitationem
              dicta? Beatae obcaecati laboriosam a quam? Nesciunt alias placeat
              cum unde atque perferendis quos vitae ullam aut maiores. Beatae!
            </p>
            <div className="landing-btn">
              <button className="landing-get-started">Get Started</button>
              <button className="landing-learn-more">Learn More</button>
            </div>
          </div>

          <div className="sidebar">
            {/* Hero illustration */}
            <img
              src={testImage}
              alt="TESISA dashboard preview"
              className="hero-image"
            />
          </div>
        </section>

        <section className="features">{/* Features */}</section>

        <section className="about">{/* About */}</section>

        <section className="cta">{/* Call to action */}</section>
      </main>

      <footer className="footer">{/* Footer content */}</footer>
    </>
  );
};

export default LandingPage2;
