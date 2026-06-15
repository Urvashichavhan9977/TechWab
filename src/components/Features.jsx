import { useState } from "react";
import "../styles/features.css";

function Features() {

  const [industry, setIndustry] = useState("retail");

  return (
  <section id="features" className="features">

      {/* TOP */}
      <div className="features-top">
        <span className="badge">
           Growth-Focused WhatsApp Marketing
        </span>

      <h2>
          WhatsApp marketing automation that
          <span> drives 3x more sales.</span>
        </h2>


        <p>
          Stop chasing leads and start closing them. Our all-in-one WhatsApp
          marketing platform combines AI-driven engagement with powerful bulk
          outreach to scale your business effortlessly.
        </p>
      </div>

      {/* FEATURES GRID */}
      <div className="feature-grid">

        <div className="feature-card">
          <h3> Intelligent AI Sales Agents</h3>
          <p>
            Deploy ChatGPT & Gemini-powered AI bots that handle customer
            inquiries and pricing 24/7.
          </p>
        </div>

        <div className="feature-card">
          <h3> Drag & Drop Flow Builder</h3>
          <p>
            Build automated WhatsApp funnels visually without writing code.
          </p>
        </div>

        <div className="feature-card">
          <h3> Personalized Bulk Messaging</h3>
          <p>
            Send mass WhatsApp campaigns with dynamic personalization.
          </p>
        </div>

        <div className="feature-card">
          <h3> Multi-Agent Shared Inbox</h3>
          <p>
            Manage all customer chats from one dashboard with your team.
          </p>
        </div>

        <div className="feature-card">
          <h3>🔗 CRM Integration</h3>
          <p>
            Connect seamlessly with CRM, Laravel apps and custom systems.
          </p>
        </div>

        <div className="feature-card">
          <h3> Anti-Ban Security Engine</h3>
          <p>
            Human-like automation with advanced safety protection.
          </p>
        </div>

      </div>
      {/* USE CASE HEADER */}

<div className="usecase-header">

 <h2>
  Discover how Tech Ai helps top industries<br />
  turn WhatsApp conversations into business 
</h2>
  <p>
    Integrate with any platform to design advanced customer journeys,
    automated bot flows, and drip campaigns.
  </p>

  <div className="industry-tabs">

  <button
    className={industry === "retail" ? "active" : ""}
    onClick={() => setIndustry("retail")}
  >
    Retail & Commerce
  </button>

  <button
    className={industry === "banking" ? "active" : ""}
    onClick={() => setIndustry("banking")}
  >
    Banking & Financial Services
  </button>

  <button
    className={industry === "travel" ? "active" : ""}
    onClick={() => setIndustry("travel")}
  >
    Travel & Hospitality
  </button>

  <button
    className={industry === "health" ? "active" : ""}
    onClick={() => setIndustry("health")}
  >
    Healthcare & Life Sciences
  </button>

</div>

</div>

      {/* WALANE STYLE USE CASES */}

      <div className="usecase-slider">

        {/* CARD 1 */}
        <div className="slider-card">

          <div className="phone">

            <div className="phone-header">
              <div className="whatsapp-top">
                <img
                  src="https://cdn-icons-png.flaticon.com/512/733/733585.png"
                  alt="WhatsApp"
                />
                <span>Tech Ai</span>
              </div>
            </div>

            <div className="chat-screen">

             <div className="msg left">

  {industry === "retail" &&
    "👋 Welcome! Looking for today's shopping deals?"}

  {industry === "banking" &&
    "🏦 Welcome! How can we assist with your account?"}

  {industry === "travel" &&
    "✈️ Welcome! Planning your next trip?"}

  {industry === "health" &&
    "🩺 Welcome! Book your healthcare consultation."}

</div>

              <div className="msg right">

  {industry === "retail" &&
    "Interested in our latest offers?"}

  {industry === "banking" &&
    "Would you like to apply for a loan?"}

  {industry === "travel" &&
    "Check our holiday packages 🌴"}

  {industry === "health" &&
    "Need an appointment today?"}

</div>
              <div className="product-card">

               <img
  src={
    industry === "retail"
      ? "https://images.unsplash.com/photo-1511707171634-5f897ff02aa9?w=400"
      : industry === "banking"
      ? "https://images.unsplash.com/photo-1556740749-5495b8b3fafc?w=400"
      : industry === "travel"
      ? "https://images.unsplash.com/photo-1507525428034-b723cf961d3e?w=400"
      : "https://images.unsplash.com/photo-1576091160399-112ba8d25d1d?w=400"
  }
  alt="Product"
/>

<h5>
  {industry === "retail" && "Samsung Galaxy S24"}
  {industry === "banking" && "Personal Loan Offer"}
  {industry === "travel" && "Dubai Holiday Package"}
  {industry === "health" && "Health Consultation"}
</h5>

<button>
  {industry === "retail" && "Buy Now"}
  {industry === "banking" && "Apply Now"}
  {industry === "travel" && "Book Now"}
  {industry === "health" && "Book Appointment"}
</button>

              </div>

            </div>

          </div>

          <p>
            Drive instant purchases with Click-to-WhatsApp ads.
          </p>

        </div>

        {/* CARD 2 */}
{/* CARD 2 */}
<div className="slider-card">

  <div className="phone">

    <div className="phone-header">
      <div className="whatsapp-top">
        <img
          src="https://cdn-icons-png.flaticon.com/512/733/733585.png"
          alt="WhatsApp"
        />
        <span>Service Assistant</span>
      </div>
    </div>

    <div className="chat-screen">

      <div className="msg left">
        {industry === "retail" && "Need help finding a product?"}
        {industry === "banking" && "Select banking service"}
        {industry === "travel" && "Choose your travel preference"}
        {industry === "health" && "Choose healthcare service"}
      </div>

      <div className="msg right">
        {industry === "retail" && "Yes 👍"}
        {industry === "banking" && "Credit Card 💳"}
        {industry === "travel" && "Holiday Package 🌴"}
        {industry === "health" && "Book Appointment 🩺"}
      </div>

      <div className="form-card">

        <h5>
          {industry === "retail" && "Shopping Categories"}
          {industry === "banking" && "Banking Services"}
          {industry === "travel" && "Travel Services"}
          {industry === "health" && "Healthcare Services"}
        </h5>

        {industry === "retail" && (
          <>
            <label><input type="radio" /> Smartphones</label>
            <label><input type="radio" /> Laptops</label>
            <label><input type="radio" /> Accessories</label>
          </>
        )}

        {industry === "banking" && (
          <>
            <label><input type="radio" /> Personal Loan</label>
            <label><input type="radio" /> Credit Card</label>
            <label><input type="radio" /> Savings Account</label>
          </>
        )}

        {industry === "travel" && (
          <>
            <label><input type="radio" /> Flight Booking</label>
            <label><input type="radio" /> Hotel Booking</label>
            <label><input type="radio" /> Tour Package</label>
          </>
        )}

        {industry === "health" && (
          <>
            <label><input type="radio" /> Doctor Consultation</label>
            <label><input type="radio" /> Lab Tests</label>
            <label><input type="radio" /> Health Checkup</label>
          </>
        )}

      </div>

    </div>

  </div>

  <p>
    Capture service requirements instantly with WhatsApp forms.
  </p>

</div>

        {/* CARD 3 */}

       {/* CARD 3 */}
<div className="slider-card">

  <div className="phone">

    <div className="phone-header">
      <div className="whatsapp-top">
        <img
          src="https://cdn-icons-png.flaticon.com/512/733/733585.png"
          alt="WhatsApp"
        />
        <span>Recommendations</span>
      </div>
    </div>

    <div className="chat-screen">

      <div className="offer-card">

        <img
          src={
            industry === "retail"
              ? "https://images.unsplash.com/photo-1511707171634-5f897ff02aa9?w=400"
              : industry === "banking"
              ? "https://images.unsplash.com/photo-1556740749-887f6717d7e4?w=400"
              : industry === "travel"
              ? "https://images.unsplash.com/photo-1507525428034-b723cf961d3e?w=400"
              : "https://images.unsplash.com/photo-1576091160550-2173dba999ef?w=400"
          }
          alt="Offer"
        />

        <h5>
          {industry === "retail" && "30% OFF Electronics 🎉"}
          {industry === "banking" && "Pre-Approved Loan 💰"}
          {industry === "travel" && "Goa Holiday Package 🌴"}
          {industry === "health" && "Free Health Checkup 🩺"}
        </h5>

        <p>
          {industry === "retail" &&
            "Recommended products based on shopping history."}

          {industry === "banking" &&
            "Exclusive banking offer for premium customers."}

          {industry === "travel" &&
            "Special travel deals selected for you."}

          {industry === "health" &&
            "Book healthcare services with instant confirmation."}
        </p>

        <button>
          {industry === "retail" && "Shop Now"}
          {industry === "banking" && "Apply Now"}
          {industry === "travel" && "Book Trip"}
          {industry === "health" && "Book Appointment"}
        </button>

      </div>

    </div>

  </div>

  <p>
    Re-engage shoppers with personalized recommendations.
  </p>

</div>
</div> {/* usecase-slider */}
      {/* CTA */}

      <div className="feature-cta">
        <h3>Ready to scale your WhatsApp ROI?</h3>

        <p>
          Join 2,000+ brands driving revenue through WhatsApp automation.
        </p>

        <button className="feature-btn">
          Start Your Free Trial
        </button>
      </div>

    </section>
  );
}

export default Features;
