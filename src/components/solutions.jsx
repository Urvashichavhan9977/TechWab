
import "../styles/solutions.css";

import adsImg from "../assets/ads.png";
import formsImg from "../assets/forms.png";
import aiImg from "../assets/ai.png";
import whatapImg from "../assets/whatap.png";

function Solutions() {
  return (
    <section className="solutions">

      <h1 className="solutions-header">
        Click-to-WhatsApp Ads, Forms & Payments
      </h1>

      {/* Section 1 */}
   {/* Section 1 */}
<div className="solution-section">

  <div className="solution-content">

    <h2>
      Run AI-Powered Ads That Click Directly to
      <span> WhatsApp</span>
    </h2>

    {/* ✅ NEW CONTENT (REPLACES OLD ONE) */}
    <p className="solution-text">
      Drive high-quality traffic straight into WhatsApp with AI-optimized Click-to-WhatsApp ads. Achieve up to 5× more leads and 2–3× higher conversions.
    </p>

    <p className="solution-text">
      With our AI-driven Conversions API, your leads are intelligently qualified, auto-segmented, and routed into chatbot flows that automate follow-ups, engagement, and conversions end-to-end inside WhatsApp.
    </p>

    <ul>
      <li>AI-optimized ad delivery</li>
      <li>Higher-quality WhatsApp leads</li>
      <li>Automated chatbot follow-ups</li>
    </ul>

  </div>

  <div className="solution-image">
    <img src={adsImg} alt="WhatsApp Ads" />
  </div>

</div>

      {/* Section 2 */}
      <div className="solution-section reverse">

        <div className="solution-content">
          <h2>
            Build WhatsApp
            <span> Forms</span>
          </h2>

          <p>
            Capture leads and collect valuable information directly
            inside WhatsApp.
          </p>

          <p>
            Gather customer feedback, registrations and enquiries
            without sending users to external pages.
          </p>

          <ul>
            <li>In-chat lead capture</li>
            <li>No external landing pages</li>
            <li>Higher form completion rates</li>
          </ul>
        </div>

        <div className="solution-image">
          <img src={formsImg} alt="WhatsApp Forms" />
        </div>

      </div>

      {/* Section 3 */}
     <div id="ai-chatbots" className="solution-section">

        <div className="solution-content">
          <h2>
            Smart AI
            <span> Chatbots</span>
          </h2>

          <p>
            Automate conversations and provide instant support
            24/7 on WhatsApp.
          </p>

          <p>
            Qualify leads automatically and route customers to
            the right team instantly.
          </p>

          <ul>
            <li>Instant replies</li>
            <li>Lead qualification</li>
            <li>24/7 customer support</li>
          </ul>
        </div>

        <div className="solution-image">
          <img src={aiImg} alt="AI Chatbot" />
        </div>

      </div>

      {/* Section 4 */}
      <div className="solution-section reverse">

        <div className="solution-content">
          <h2>
            Collect Payments on
            <span> WhatsApp</span>
          </h2>

          <p>
            Receive secure payments directly inside WhatsApp
            with seamless checkout experiences.
          </p>

          <p>
            Improve conversions and reduce drop-offs with
            integrated payment workflows.
          </p>

          <ul>
            <li>UPI & Payment Links</li>
            <li>Instant Confirmation</li>
            <li>Secure Transactions</li>
          </ul>
        </div>

        <div className="solution-image">
          <img src={whatapImg} alt="WhatsApp Payments" />
        </div>

      </div>

    </section>
  );
}

export default Solutions;

