// src/components/common/TextReviews.jsx

import { useEffect, useRef } from "react";

const LINKEDIN_PATH = "M20.447 20.452H16.89v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.345V9h3.41v1.561h.049c.476-.9 1.637-1.852 3.37-1.852 3.601 0 4.268 2.37 4.268 5.455v6.288zM5.337 7.433a1.993 1.993 0 1 1 0-3.987 1.993 1.993 0 0 1 0 3.987zM6.813 20.452H3.861V9h2.952v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0z";
const STAR_PATH    = "M12 .587l3.668 7.431 8.2 1.192-5.934 5.782 1.401 8.178L12 18.897l-7.335 3.856 1.401-8.178L.132 9.21l8.2-1.192z";

const LinkedInIcon = () => (
  <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" fill="#0a66c2" viewBox="0 0 24 24" aria-hidden="true" role="img">
    <path d={LINKEDIN_PATH} />
  </svg>
);

const Stars = () => (
  <ul className="rating-list list-unstyled d-flex">
    {[1, 2, 3, 4, 5].map((i) => (
      <li key={i}>
        <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" fill="#FFD700" viewBox="0 0 24 24" aria-hidden="true">
          <path d={STAR_PATH} />
        </svg>
      </li>
    ))}
  </ul>
);

const reviews = [
  {
    img:  "assets/img/profile/nidhi.webp",
    name: "Nidhi Sharma",
    role: "Cybersecurity Analyst",
    text: "The CEH v13 course transformed my career. The practical labs and expert guidance helped me master ethical hacking techniques, landing me a dream role in cybersecurity.",
  },
  {
    img:  "assets/img/profile/vijay-gawas.webp",
    name: "Vijay Gawas",
    role: "Cybersecurity Analyst",
    text: "The CEH v13 course transformed my career. The practical labs and expert guidance helped me master ethical hacking techniques, landing me a dream role in cybersecurity.",
  },
  {
    img:  "assets/img/profile/adnan-shaikh.webp",
    name: "Adnan Shaikh",
    role: "Cybersecurity Analyst",
    text: "The CEH v13 course was a game-changer for my career. The hands-on labs and expert mentorship gave me the confidence and skills to secure my dream job in cybersecurity.",
  },
  {
    img:  "assets/img/profile/arpit.webp",
    name: "Arpit",
    role: "Cybersecurity Analyst",
    text: "CEH v13 completely reshaped my career path. The real-world labs and expert-led training helped me gain practical hacking skills and achieve my cybersecurity goals.",
  },
  {
    img:  "assets/img/profile/suhana-manoj-shivpurkar.webp",
    name: "Suhana Manoj Shivpurkar",
    role: "Cybersecurity Analyst",
    text: "Before CEH v13, I lacked real-world exposure. The course's practical approach and expert mentorship not only enhanced my ethical hacking skills but also opened the door to my dream cybersecurity role.",
  },
  {
    img:  "assets/img/profile/darshan-gosavi.webp",
    name: "Darshan Gosavi",
    role: "Cybersecurity Analyst",
    text: "Completing the CEH v13 certification boosted my career growth tremendously. The interactive labs and professional guidance equipped me with in-demand cybersecurity skills.",
  },
  {
    img:  "assets/img/profile/yash-jagtap.webp",
    name: "Yash Jagtap",
    role: "Cybersecurity Analyst",
    text: "CEH v13 gave me the competitive edge I needed. The real-world training and expert support helped me transition smoothly into a full-time cybersecurity position.",
  },
];

const ReviewCard = ({ img, name, role, text }) => (
  <div className="success-speaks-reviwe-items">
    <div className="card">
      <img src={img} className="img-top" alt={`${name} review`} loading="lazy" decoding="async" />
      <Stars />
      <div className="card-body">
        <p className="card-text line-clamp-1">{text}</p>
        <div className="card-wraper d-flex align-items-center justify-content-between">
          <div className="card-content">
            <h4>{name}</h4>
            <p>{role}</p>
          </div>
          <div className="card-icon">
            <LinkedInIcon />
          </div>
        </div>
      </div>
    </div>
  </div>
);

const TextReviews = ({
  badge     = "Recent Placements Testimonials",
  title     = "Red Hat Certified System Administrator",
  highlight = "Reviews",
  data      = reviews,
}) => {
  const sliderRef = useRef(null);

  useEffect(() => {
    // Wait for DOM + jQuery + slick to all be ready
    const timer = setTimeout(() => {
      const $ = window.$;

      // Guard: skip if jQuery or slick not loaded, or ref is gone
      if (!$ || !$.fn || !$.fn.slick || !sliderRef.current) return;

      const $el = $(sliderRef.current);

      // Destroy previous instance if any (prevents double-init on hot reload)
      if ($el.hasClass("slick-initialized")) {
        $el.slick("unslick");
      }

      $el.slick({
        slidesToShow: 4,
        slidesToScroll: 1,
        arrows: true,
        dots: true,
        autoplay: false,
        responsive: [
          { breakpoint: 1200, settings: { slidesToShow: 3 } },
          { breakpoint: 992,  settings: { slidesToShow: 2 } },
          { breakpoint: 576,  settings: { slidesToShow: 1 } },
        ],
      });
    }, 300); // small delay ensures DOM is painted and slick is available

    return () => {
      clearTimeout(timer);
      const $ = window.$;
      if (!$ || !sliderRef.current) return;
      const $el = $(sliderRef.current);
      if ($el.hasClass("slick-initialized")) $el.slick("unslick");
    };
  }, []);

  return (
    <section className="success-speaks-reviwe course-speaks section-header text-center lazy-section">
      <div className="container">
        <span className="section-badge">{badge}</span>
        <h2 className="heading-main text-center mb-5">
          {title} <span className="red-color">{highlight}</span>
        </h2>

        <div
          className="success-speaks-reviwe-slider slider-arrows-cs"
          ref={sliderRef}
        >
          {data.map((review) => (
            <ReviewCard key={review.name} {...review} />
          ))}
        </div>
      </div>
    </section>
  );
};

export default TextReviews;