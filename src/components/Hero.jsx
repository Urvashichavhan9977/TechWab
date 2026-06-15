import { TypeAnimation } from "react-type-animation";
import "../styles/hero.css";

function Hero() {
  return (
    <section id="home" className="hero">

      <div className="hero-left">

       <div className="badge">
  AI-powered WhatsApp selling , replies & follow ups Worldwide
</div>

<h1 className="hero-title">

  <TypeAnimation
    sequence={[
      "Automate Customer Conversations with WhatsApp AI",
      2000,   // pause at end
    ]}
    wrapper="span"
    speed={60}
    repeat={Infinity}
    cursor={true}
  />

</h1>

<p className="hero-subtext">
  Engage customers instantly, automate responses, and drive conversions through the world's most popular messaging platform
</p>

        <div className="hero-buttons">
          <button className="primary-btn">
            Start Free Trial
          </button>

          <button className="secondary-btn">
            Book Demo
          </button>
        </div>

      </div>

      <div className="chatbot-card">

        <div className="chat-header">
          💬 TechAI Assistant
        </div>

        <div className="chat-body">

          <div className="msg user msg1">
            Hi 👋
          </div>

          <div className="msg bot msg2">
            Hello! Welcome to TechAI.
          </div>

          <div className="msg user msg3">
            Can you automate my WhatsApp?
          </div>

          <div className="msg bot msg4">
            Yes! We automate support, leads & follow-ups.
          </div>

          <div className="msg user msg5">
            Amazing 🚀
          </div>

          <div className="msg bot msg6">
            Let's grow your business.
          </div>

        </div>

      </div>

    </section>
  );
}

export default Hero;