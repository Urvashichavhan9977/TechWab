import "../styles/CTA.css";

function CTA() {
  const steps = [
    {
      icon: "📝",
      number: "01",
      title: "Book a Demo",
      desc: "Meet our experts to understand your use case"
    },
    {
      icon: "📞",
      number: "02",
      title: "Get onboarded",
      desc: "An onboarding manager will contact you within 24 hours"
    },
    {
      icon: "👨‍💻",
      number: "03",
      title: "Configure & Train",
      desc: "We set up your account and walk you through live training"
    },
    {
      icon: "🚀",
      number: "04",
      title: "Go Live",
      desc: "Start engaging customers on WhatsApp"
    }
  ];

  return (
    <section className="cta-section">

      <p className="cta-top-text">
        Don't see your industry?
        <span> TechAI </span>
        can be customized for any business need.
      </p>

      <h2 className="cta-title">
        How do I get started?
      </h2>

      <div className="timeline">

        {steps.map((step, index) => (
          <div className="timeline-item" key={index}>

            <div className="timeline-icon">
              {step.icon}
            </div>

            <div className="timeline-number">
              {step.number}
            </div>

            <h3>{step.title}</h3>

            <p>{step.desc}</p>

          </div>
        ))}

      </div>

    </section>
  );
}

export default CTA;