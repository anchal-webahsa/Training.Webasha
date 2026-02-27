// src/components/common/VideoReviews.jsx

import { useEffect } from "react";

const videos = [
  { img: "assets/img/testimonials/feedback.webp",  videoId: "IT7R756mMK0" },
  { img: "assets/img/testimonials/feedback1.webp", videoId: "dbqDEZsmaUc" },
  { img: "assets/img/testimonials/feedback2.webp", videoId: "zI4G80v19pI" },
  { img: "assets/img/testimonials/feedback3.webp", videoId: "YNmiLWqtN7E" },
  { img: "assets/img/testimonials/feedback4.webp", videoId: "g5L8iaj4nf4" },
  { img: "assets/img/testimonials/feedback5.webp", videoId: "-dL8xYXF0Io" },
];

const VideoReviews = ({
  badge     = "Recent Placements Testimonials",
  title     = "Red Hat Certified System Administrator",
  highlight = "Recent Reviews",
}) => {

  useEffect(() => {
    const timer = setTimeout(() => {
      const $ = window.$;
      if (!$ || !$.fn || !$.fn.slick) return;

      const $el = $(".course-recent-reviews-slider");
      if ($el.hasClass("slick-initialized")) $el.slick("unslick");

      $el.slick({
        slidesToShow:   3,
        slidesToScroll: 1,
        arrows:         false,
        dots:           false,
        autoplay:       true,
        autoplaySpeed:  3000,
        responsive: [
          { breakpoint: 992, settings: { slidesToShow: 2 } },
          { breakpoint: 576, settings: { slidesToShow: 1 } },
        ],
      });
    }, 300);

    return () => {
      clearTimeout(timer);
      const $ = window.$;
      if (!$) return;
      const $el = $(".course-recent-reviews-slider");
      if ($el.hasClass("slick-initialized")) $el.slick("unslick");
    };
  }, []);

  return (
    <section className="course-recent-reviews section-header text-center lazy-section" id="sticky-sidebar2">
      <span className="section-badge">{badge}</span>
      <h2 className="heading-main-1 text-white text-center">
        {title} <span className="red-color">{highlight}</span>
      </h2>

      {/* Video Slider */}
      <div className="course-recent-reviews-slider">
        {videos.map((v, i) => (
          <div className="recent-reviews-items" key={i}>
            <div className="items-video">
              <img src={v.img} alt={`review-${i}`} />
              <div className="thumbnail-position">
                <button
                  type="button"
                  className="btn play-video border-0 video-btn"
                  data-bs-toggle="modal"
                  data-bs-target="#videoModal"
                  data-video-id={v.videoId}
                >
                  <img src="assets/imgs/video-play.png" alt="play" />
                </button>
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* View All Button */}
      <div className="text-center mt-4">
        <a
          href="student-feedback"
          className="btn btn-outline-primary mx-auto btn-width text-decoration-none"
        >
          View All
        </a>
      </div>
    </section>
  );
};

export default VideoReviews;