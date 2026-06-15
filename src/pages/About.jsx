import "../styles/solutions.css";

import adsImg from "../assets/ads.png";
import formsImg from "../assets/forms.png";
import aiImg from "../assets/ai.png";
import whatapImg from "../assets/whatap.png";

function AboutUs() {
  return (
    <section className="solutions">

      <h1 className="solutions-header">
        About Tech AI
      </h1>

      {/* Section 1 */}
      <div className="solution-section">

        <div className="solution-content">
          <h2>
            Transforming Business Through
            <span> WhatsApp Automation</span>
          </h2>

          <p>
            At Tech AI, we help businesses automate customer
            conversations, generate leads, and boost sales using
            powerful WhatsApp solutions.
          </p>

          <p>
            Our mission is to simplify communication and help
            companies grow faster with AI-powered automation.
          </p>

          <ul>
            <li>Smart WhatsApp Automation</li>
            <li>Lead Generation Solutions</li>
            <li>AI-Powered Customer Engagement</li>
          </ul>
        </div>

        <div className="solution-image">
          <img src={adsImg} alt="About Us" />
        </div>

      </div>

      {/* Section 2 */}
      <div className="solution-section reverse">

        <div className="solution-content">
          <h2>
            Our
            <span> Mission</span>
          </h2>

          <p>
            We aim to help businesses connect with customers
            instantly through intelligent WhatsApp experiences.
          </p>

          <p>
            By automating repetitive tasks, businesses can focus
            on growth while delivering exceptional customer service.
          </p>

          <ul>
            <li>Increase Efficiency</li>
            <li>Reduce Response Time</li>
            <li>Improve Customer Satisfaction</li>
          </ul>
        </div>

        <div className="solution-image">
          <img src={formsImg} alt="Mission" />
        </div>

      </div>

      {/* Section 3 */}
      <div className="solution-section">

        <div className="solution-content">
          <h2>
            Why Choose
            <span> Tech AI?</span>
          </h2>

          <p>
            We combine AI technology, WhatsApp automation,
            and business expertise to create powerful growth solutions.
          </p>

          <p>
            Our platform helps businesses capture leads,
            nurture customers, and automate sales processes.
          </p>

          <ul>
            <li>AI Chatbots</li>
            <li>WhatsApp Marketing</li>
            <li>Automated Lead Nurturing</li>
          </ul>
        </div>

        <div className="solution-image">
         <img src={aiImg} alt="Why Choose Us" />
        </div>

      </div>

      {/* Section 4 */}
      <div className="solution-section reverse">

        <div className="solution-content">
          <h2>
            Helping Businesses
            <span> Scale Faster</span>
          </h2>

          <p>
            From startups to growing enterprises, we provide
            automation solutions that save time and increase revenue.
          </p>

          <p>
            Our goal is to make customer communication smarter,
            faster, and more effective through WhatsApp.
          </p>

          <ul>
            <li>24/7 Customer Support</li>
            <li>Automated Sales Funnel</li>
            <li>Higher Conversion Rates</li>
          </ul>
        </div>

        <div className="solution-image">
         <img src={whatapImg} alt="Growth" />

      </div>
 </div>
    </section>
  );
}

export default AboutUs;