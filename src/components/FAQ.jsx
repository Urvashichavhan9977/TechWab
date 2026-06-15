import "../styles/faq.css";
import { useState } from "react";

function FAQ() {
  const [open, setOpen] = useState(null);

  const faqs = [
    {
      q: "What is TechAI?",
      a: "TechAI is an AI-powered WhatsApp automation platform that helps businesses automate customer support, lead generation, sales conversations, and follow-ups."
    },
    {
      q: "Do I need WhatsApp Business?",
      a: "Yes, a WhatsApp Business account is required to connect your number and use automation features."
    },
    {
      q: "Can AI reply automatically?",
      a: "Yes, TechAI can automatically reply to customer messages 24/7 using AI-powered chatbots."
    },
    {
      q: "Is there a free trial available?",
      a: "Yes, we offer a free trial so you can explore all key features before choosing a paid plan."
    }
  ];

  return (
    <section id="faq" className="faq">

      <h2 className="faq-title">
        Frequently Asked Questions(FAQs)
        <p className="faq-subtitle">
  Got questions? We've got answers!
</p>
      </h2>

      <div className="faq-container">

        {faqs.map((faq, index) => (
          <div key={index} className="faq-item">

            <button
              className="faq-question"
              onClick={() => setOpen(open === index ? null : index)}
            >
              <span>{faq.q}</span>
              <span className="faq-icon">
                {open === index ? "−" : "+"}
              </span>
            </button>

            {open === index && (
              <div className="faq-answer">
                {faq.a}
              </div>
            )}

          </div>
        ))}

      </div>

    </section>
  );
}

export default FAQ;