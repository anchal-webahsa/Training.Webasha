import Slider from "react-slick";
import "slick-carousel/slick/slick.css";
import "slick-carousel/slick/slick-theme.css";

const courses = [
  {
    img: "assets/img/course/eccouncil/ceh.webp",
    alt: "Certified Ethical Hacker CEH Course",
    title: "CEH | Certified Ethical Hacker",
    desc: 'Master ethical hacking with the <strong>Certified Ethical Hacker (CEH)</strong> certification, covering penetration testing, vulnerability assessment, and real-world attack techniques.',
    students: "2,100", rating: "4.5", href: "ceh-course",
  },
  {
    img: "assets/img/course/eccouncil/ceh-practical.webp",
    alt: "CEH Practical Course",
    title: "CEH Practical",
    desc: 'Validate hands-on skills with the <strong>CEH Practical</strong> certification, a 6-hour live exam testing real-world penetration testing in a simulated environment.',
    students: "1,400", rating: "4.7", href: "ceh-practical",
  },
  {
    img: "assets/img/course/eccouncil/ecih.webp",
    alt: "EC-Council Certified Incident Handler",
    title: "ECIH | Certified Incident Handler",
    desc: 'Manage security incidents with the <strong>EC-Council Certified Incident Handler (ECIH)</strong> certification, focusing on incident response and recovery strategies.',
    students: "1,200", rating: "4.5", href: "ecih-course",
  },
  {
    img: "assets/img/course/eccouncil/csa.webp",
    alt: "Certified SOC Analyst v2",
    title: "CSA | Certified SOC Analyst v2",
    desc: 'Monitor and respond to security threats with the <strong>Certified SOC Analyst (CSA) v2</strong> certification, focusing on Security Operations Center (SOC) operations and analysis.',
    students: "1,300", rating: "4.6", href: "csa-course",
  },
  {
    img: "assets/img/course/eccouncil/ctia.webp",
    alt: "Certified Threat Intelligence Analyst",
    title: "CTIA | Certified Threat Intelligence Analyst",
    desc: 'Develop threat intelligence skills with the <strong>Certified Threat Intelligence Analyst (CTIA)</strong> certification, focusing on analyzing and mitigating cyber threats.',
    students: "1,100", rating: "4.5", href: "ctia-course",
  },
  {
    img: "assets/img/course/eccouncil/cnd.webp",
    alt: "Certified Network Defender",
    title: "CND | Certified Network Defender",
    desc: 'Protect networks with the <strong>Certified Network Defender (CND)</strong> certification, focusing on network security, threat detection, and response strategies.',
    students: "1,500", rating: "4.6", href: "cnd-course",
  },
  {
    img: "assets/img/course/eccouncil/cciso.webp",
    alt: "Certified Chief Information Security Officer",
    title: "CCISO | Chief Information Security Officer",
    desc: 'Lead cybersecurity strategies with the <strong>Certified Chief Information Security Officer (CCISO)</strong> certification, focusing on executive-level security management.',
    students: "900", rating: "4.6", href: "cciso-course",
  },
  {
    img: "assets/img/course/eccouncil/edrp.webp",
    alt: "EC-Council Disaster Recovery Professional",
    title: "EDRP v3 | Disaster Recovery Professional",
    desc: 'Prepare for disaster recovery with the <strong>EC-Council Disaster Recovery Professional (EDRP) v3</strong> certification, focusing on business continuity and disaster recovery planning.',
    students: "900", rating: "4.5", href: "edrp-training",
  },
];

const RelatedCourses = () => {
  const settings = {
    dots: true,
    infinite: true,
    speed: 500,
    slidesToShow: 4,
    slidesToScroll: 1,
    arrows: true,
    responsive: [
      { breakpoint: 1200, settings: { slidesToShow: 3 } },
      { breakpoint: 900,  settings: { slidesToShow: 2 } },
      { breakpoint: 576,  settings: { slidesToShow: 1 } },
    ],
  };

  return (
    <section className="course-related-courses lazy-section visible">

      {/* ── Section Header ── */}
      <div className="section-header text-center mb-4 mt-4">
        <span className="section-badge">Popular Courses</span>
        <h2 className="heading-main-1 text-center">
          Popular Training &amp;{" "}
          <span className="red-color">Certification Courses</span>
        </h2>
        <p className="desc text-center">
          Find additional courses to boost your career and skills.
        </p>
      </div>

      {/* ── Slider ── */}
      <div className="container">
        <div className="course-discover-profile-slider slider-arrows-cs">
          <Slider {...settings}>
            {courses.map((course, i) => (
              <div className="items" key={i}>
                <div className="card card-hover">

                  {/* Image — */}
                  <img
                    src={course.img}
                    className="card-img-top"
                    alt={course.alt}
                    width="360"
                    height="100%"
                    loading="lazy"
                    decoding="async"
                  />

                  {/* Card Inner — */}
                  <div className="card-inner">
                    <div className="card-wraper">
                      <h3 className="card-title">{course.title}</h3>
                    </div>

                    <p
                      className="description mb-0"
                      dangerouslySetInnerHTML={{ __html: course.desc }}
                    />

                    {/* Footer — students + rating  */}
                    <div className="d-flex justify-content-between align-items-center mt-3">
                      <span className="d-flex align-items-center">
                        {/* users icon */}
                        <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" fill="currentColor" viewBox="0 0 24 24" className="me-1">
                          <path d="M16 11c1.66 0 2.99-1.34 2.99-3S17.66 5 16 5c-1.66 0-3 1.34-3 3s1.34 3 3 3zm-8 0c1.66 0 2.99-1.34 2.99-3S9.66 5 8 5C6.34 5 5 6.34 5 8s1.34 3 3 3zm0 2c-2.33 0-7 1.17-7 3.5V19h14v-2.5c0-2.33-4.67-3.5-7-3.5zm8 0c-.29 0-.62.02-.97.05 1.16.84 1.97 1.97 1.97 3.45V19h6v-2.5c0-2.33-4.67-3.5-7-3.5z"/>
                        </svg>
                        {course.students} students
                      </span>
                      <span className="d-flex align-items-center">
                        {/* star icon */}
                        <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" fill="#FFD700" viewBox="0 0 24 24" className="me-1">
                          <path d="M12 .587l3.668 7.431 8.2 1.192-5.934 5.782 1.4 8.178L12 18.897l-7.334 3.857 1.4-8.178L.132 9.21l8.2-1.192z"/>
                        </svg>
                        {course.rating}
                      </span>
                    </div>

                    {/* CTA */}
                    <div className="button-group mt-3">
                      <a
                        href={course.href}
                        className="btn btn-outline-primary"
                        aria-label="Learn More"
                      >
                        Explore More{" "}
                        <i className="fa-solid fa-arrow-right" />
                      </a>
                    </div>

                  </div>
                </div>
              </div>
            ))}
          </Slider>
        </div>
      </div>

      {/* ── View All ── */}
      <div className="text-center mt-4">
        <a href="all-courses" className="btn btn-outline-primary">
          View All
        </a>
      </div>

    </section>
  );
};

export default RelatedCourses;