// src/components/common/RelatedCourses.jsx

import { useEffect } from "react";

// SVG icons extracted once
const PeopleIcon = () => (
  <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" fill="currentColor" viewBox="0 0 24 24" className="me-1">
    <path d="M16 11c1.7 0 3-1.3 3-3s-1.3-3-3-3-3 1.3-3 3 1.3 3 3 3zm-8 0c1.7 0 3-1.3 3-3S9.7 5 8 5 5 6.3 5 8s1.3 3 3 3zm0 2c-2.3 0-7 1.2-7 3.5V20h14v-3.5C15 14.2 10.3 13 8 13zm8 0c-.3 0-.7 0-1 .1 1.2.8 2 2.1 2 3.4V20h6v-3.5c0-2.3-4.7-3.5-7-3.5z" />
  </svg>
);

const StarIcon = () => (
  <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" fill="#FFD700" viewBox="0 0 24 24" className="me-1">
    <path d="M12 .587l3.668 7.431 8.2 1.192-5.934 5.782 1.401 8.178L12 18.897l-7.335 3.856 1.401-8.178L.132 9.21l8.2-1.192z" />
  </svg>
);

// ── All 18 courses ──
const courses = [
  {
    img:      "assets/img/course/redhat/rh124.webp",
    alt:      "Red Hat Certified System Administrator I",
    title:    "RHCSA I | RH124 | EX200",
    desc:     <>Build foundational Linux administration skills with the <strong>Red Hat Certified System Administrator (RHCSA) I</strong> certification, covering essential system management tasks.</>,
    students: "1,500",
    rating:   "4.9",
    href:     "rhcsa1",
  },
  {
    img:      "assets/img/course/redhat/rh134.webp",
    alt:      "Red Hat Certified System Administrator II",
    title:    "RHCSA II | RH134 | EX200",
    desc:     <>Advance your Linux skills with the <strong>Red Hat Certified System Administrator (RHCSA) II</strong> certification, focusing on automation and enterprise-level administration.</>,
    students: "1,400",
    rating:   "4.9",
    href:     "rhcsa2",
  },
  {
    img:      "assets/img/course/redhat/rhcsa.webp",
    alt:      "Red Hat Certified System Administrator",
    title:    "RHCSA | EX200",
    desc:     <>Master Linux system administration with the <strong>Red Hat Certified System Administrator (RHCSA)</strong> certification, covering essential skills for managing Red Hat Enterprise Linux environments.</>,
    students: "1,456",
    rating:   "4.9",
    href:     "redhat-linux-rhcsa-online-training-institute-certification-exam-center",
  },
  {
    img:      "assets/img/course/redhat/rhce.webp",
    alt:      "Red Hat Certified Engineer",
    title:    "RHCE | EX294",
    desc:     <>Elevate your expertise with the <strong>Red Hat Certified Engineer (RHCE)</strong> certification, focusing on advanced automation and system management using Ansible.</>,
    students: "1,456",
    rating:   "4.9",
    href:     "rhce",
  },
  {
    img:      "assets/img/course/redhat/ansible.webp",
    alt:      "Red Hat Certified Specialist in Ansible Automation",
    title:    "Ansible Automation | RH294",
    desc:     <>Master automation with the <strong>Red Hat Certified Specialist in Ansible Automation</strong> certification, focusing on streamlining IT operations.</>,
    students: "1,300",
    rating:   "4.9",
    href:     "linux-automation-training-rh294",
  },
  {
    img:      "assets/img/course/redhat/rh403.webp",
    alt:      "Red Hat Satellite 6 Administration",
    title:    "Satellite Administration | EX403",
    desc:     <>Learn to manage large-scale Linux environments with the <strong>Red Hat Satellite 6 Administration</strong> certification, focusing on system deployment and updates.</>,
    students: "1,100",
    rating:   "4.9",
    href:     "red-hat-satellite-administration-online-training-institute-certification-exam-center",
  },
  {
    img:      "assets/img/course/redhat/rh436.webp",
    alt:      "Red Hat Certified Specialist in High Availability Clustering",
    title:    "High Availability Clustering | EX436",
    desc:     <>Ensure system reliability with the <strong>Red Hat Certified Specialist in High Availability Clustering</strong> certification, focusing on cluster management and failover solutions.</>,
    students: "900",
    rating:   "4.9",
    href:     "rh436",
  },
  {
    img:      "assets/img/course/redhat/do188.webp",
    alt:      "Introduction to Containers with Podman",
    title:    "Containers with Podman | EX188",
    desc:     <>Learn container management with the <strong>Introduction to Containers with Podman</strong> course, mastering lightweight containerization for Red Hat systems.</>,
    students: "4,200",
    rating:   "4.9",
    href:     "containers-kubernetes-red-hat-openshift-online-training-institute-certification-exam-center",
  },
  {
    img:      "assets/img/course/redhat/do280.webp",
    alt:      "Red Hat OpenShift Administration II",
    title:    "OpenShift Administration II | EX280",
    desc:     <>Configure production-grade clusters with the <strong>Red Hat OpenShift Administration II</strong> course, mastering container orchestration.</>,
    students: "4,100",
    rating:   "4.9",
    href:     "openshift",
  },
  {
    img:      "assets/img/course/redhat/openshift-ai.webp",
    alt:      "Red Hat OpenShift AI",
    title:    "OpenShift AI | EX267",
    desc:     <>Develop and deploy AI/ML applications with the <strong>Red Hat OpenShift AI</strong> course, leveraging cutting-edge containerized environments.</>,
    students: "800",
    rating:   "4.9",
    href:     "red-hat-openshift-virtualization",
  },
  {
    img:      "assets/img/course/redhat/openshift-virtualization.webp",
    alt:      "Red Hat OpenShift Virtualization",
    title:    "OpenShift Virtualization | EX316",
    desc:     <>Manage virtual machines in containerized environments with the <strong>Red Hat OpenShift Virtualization</strong> course, enhancing hybrid cloud capabilities.</>,
    students: "850",
    rating:   "4.8",
    href:     "red-hat-openshift-virtualization",
  },
  {
    img:      "assets/img/course/redhat/ex380.webp",
    alt:      "Red Hat OpenShift Administration III",
    title:    "OpenShift Administration III | EX380",
    desc:     <>Advance your OpenShift skills with the <strong>Red Hat OpenShift Administration III</strong> course, focusing on automation and integration for complex clusters.</>,
    students: "700",
    rating:   "4.7",
    href:     "red-hat-openshift-advanced",
  },
  {
    img:      "assets/img/course/redhat/ex430.webp",
    alt:      "Securing Kubernetes Clusters with Red Hat Advanced Cluster Security",
    title:    "Securing Kubernetes | EX430",
    desc:     <>Secure Kubernetes clusters with the <strong>Red Hat Advanced Cluster Security</strong> course, focusing on robust container security practices.</>,
    students: "650",
    rating:   "4.6",
    href:     "red-hat-openshift-advanced",
  },
  {
    img:      "assets/img/course/redhat/ex480.webp",
    alt:      "Multicluster Management with Red Hat OpenShift",
    title:    "Multicluster Management | EX480",
    desc:     <>Manage multiple clusters with the <strong>Multicluster Management with Red Hat OpenShift</strong> course, mastering large-scale container operations.</>,
    students: "600",
    rating:   "4.7",
    href:     "red-hat-openshift-advanced",
  },
  {
    img:      "assets/img/course/redhat/ad183.webp",
    alt:      "Red Hat Certified Enterprise Application Developer",
    title:    "Red Hat Application Development I: Programming in Java EE | AD183",
    desc:     <>Develop enterprise applications with the <strong>Red Hat Certified Enterprise Application Developer (RHCJD)</strong> certification, focusing on Java and OpenShift development.</>,
    students: "1,000",
    rating:   "4.9",
    href:     "#",
  },
  {
    img:      "assets/img/course/redhat/do180.webp",
    alt:      "Red Hat Certified Specialist in Containers and Kubernetes",
    title:    "Containers and Kubernetes | DO180",
    desc:     <>Master container orchestration with the <strong>Red Hat Certified Specialist in Containers and Kubernetes</strong> certification, focusing on Kubernetes and OpenShift.</>,
    students: "1,150",
    rating:   "4.7",
    href:     "containers-kubernetes-red-hat-openshift-online-training-institute-certification-exam-center",
  },
  {
    img:      "assets/img/course/redhat/pe110.webp",
    alt:      "Red Hat Certified System Administrator in Red Hat OpenStack",
    title:    "OpenStack Administrator | PE110",
    desc:     <>Manage cloud infrastructure with the <strong>Red Hat Certified System Administrator in Red Hat OpenStack</strong> certification, focusing on OpenStack deployment and administration.</>,
    students: "1,050",
    rating:   "4.5",
    href:     "redhat-openstack-cl110-online-training-institute-certification-exam-center",
  },
  {
    img:      "assets/img/course/redhat/ex210.webp",
    alt:      "Red Hat Certified Engineer in Red Hat OpenStack",
    title:    "OpenStack Engineer | EX210",
    desc:     <>Advance your cloud expertise with the <strong>Red Hat Certified Engineer in Red Hat OpenStack</strong> certification, focusing on advanced OpenStack management.</>,
    students: "900",
    rating:   "4.6",
    href:     "open-stack",
  },
  {
    img:      "assets/img/course/redhat/ex415.webp",
    alt:      "Red Hat Certified Specialist in Security: Linux",
    title:    "Security: Linux | EX415",
    desc:     <>Enhance Linux security with the <strong>Red Hat Certified Specialist in Security: Linux</strong> certification, focusing on securing Red Hat systems.</>,
    students: "800",
    rating:   "4.5",
    href:     "red-hat-security-linux",
  },
  {
    img:      "assets/img/course/redhat/ex362.webp",
    alt:      "Red Hat Certified Specialist in Identity Management",
    title:    "Identity Management | EX362",
    desc:     <>Manage enterprise identities with the <strong>Red Hat Certified Specialist in Identity Management</strong> certification, focusing on secure authentication and authorization.</>,
    students: "950",
    rating:   "4.6",
    href:     "red-hat-identity-management",
  },
  {
    img:      "assets/img/course/redhat/ex442.webp",
    alt:      "Red Hat Certified Specialist in Performance Tuning",
    title:    "Performance Tuning | EX442",
    desc:     <>Optimize system performance with the <strong>Red Hat Certified Specialist in Performance Tuning</strong> certification, focusing on fine-tuning Linux environments.</>,
    students: "700",
    rating:   "4.5",
    href:     "rh442",
  },
];

const CourseCard = ({ img, alt, title, desc, students, rating, href }) => (
  <div className="items">
    <div className="card card-hover">
      <img
        src={img}
        className="card-img-top"
        alt={alt}
        width="360"
        height="100%"
        loading="lazy"
        decoding="async"
      />
      <div className="card-inner">
        <div className="card-wraper">
          <h3 className="card-title">{title}</h3>
        </div>
        <p className="description mb-0">{desc}</p>

        <div className="d-flex justify-content-between align-items-center mt-3">
          <span className="d-flex align-items-center">
            <PeopleIcon /> {students} students
          </span>
          <span className="d-flex align-items-center">
            <StarIcon /> {rating}
          </span>
        </div>

        <div className="button-group mt-3">
          <a href={href} className="btn btn-outline-primary" aria-label="Learn More">
            Explore More <i className="fa-solid fa-arrow-right" />
          </a>
        </div>
      </div>
    </div>
  </div>
);

const RelatedCourses = () => {
  useEffect(() => {
    const timer = setTimeout(() => {
      const $ = window.$;
      if (!$ || !$.fn || !$.fn.slick) return;

      const $el = $(".related-courses-slider");
      if ($el.hasClass("slick-initialized")) $el.slick("unslick");

      $el.slick({
        slidesToShow:   4,
        slidesToScroll: 1,
        arrows:         true,
        dots:           false,
        autoplay:       false,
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
      const $el = $(".related-courses-slider");
      if ($el.hasClass("slick-initialized")) $el.slick("unslick");
    };
  }, []);

  return (
    <section className="course-related-courses lazy-section">
      <div className="section-header text-center mb-4">
        <span className="section-badge">Related Courses</span>
        <h2 className="heading-main-1 text-center">
          Explore <span className="red-color">Related Courses</span>
        </h2>
        <p className="desc text-center">
          Find additional courses to boost your career and skills.
        </p>
      </div>

      <div className="container">
        <div className="course-discover-profile-slider related-courses-slider slider-arrows-cs">
          {courses.map((c, i) => <CourseCard key={i} {...c} />)}
        </div>

        <div className="text-center mt-4">
          <a href="#" className="btn btn-outline-primary mx-auto btn-width text-decoration-none">
            View All
          </a>
        </div>
      </div>
    </section>
  );
};

export default RelatedCourses;