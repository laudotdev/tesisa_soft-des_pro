import { Navbar } from "../components/Navs";
import testImage from '../assets/test.png';
import ImgHelper from "../helper-image/ImgHelper";
import "../styles/LandingPage2.css";

const LandingPage2 = () => {
  return (
    <>
      <header className="header">
        <Navbar />
      </header>

      <main className="main">
        <section className="hero">
          <div className="content">{/* Hero content */}</div>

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
