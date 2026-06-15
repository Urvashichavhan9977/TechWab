import "../styles/reviews.css";

function Reviews() {
  const reviews = [
    {
      name: "Rahul Sharma",
      company: "Digital Agency",
      review: "TechAI helped us automate customer support.",
    },
    {
      name: "Priya Verma",
      company: "E-Commerce Store",
      review: "AI responses are fast and accurate.",
    },
    {
      name: "Amit Patel",
      company: "Marketing Firm",
      review: "Powerful WhatsApp automation platform.",
    },
  ];

  const allReviews = [...reviews, ...reviews, ...reviews];

  return (
    <section id="reviews" className="reviews-section">

      <div className="reviews-container">

        {/* 🔥 TITLE BOX CENTER */}
        <h2 className="reviews-title">
          Trusted By Businesses
        </h2>

        <div className="slider">
          <div className="slide-track">

            {allReviews.map((item, index) => (
              <div className="card" key={index}>
                <div className="stars">⭐⭐⭐⭐⭐</div>

                <p className="review-text">
                  "{item.review}"
                </p>

                <h3 className="name">{item.name}</h3>
                <p className="company">{item.company}</p>
              </div>
            ))}

          </div>
        </div>

      </div>

    </section>
  );
}

export default Reviews;