import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import {
  faBookOpen,
  faArrowRight,
  faCheckCircle,
  faClipboardCheck,
  faUsers,
} from "@fortawesome/free-solid-svg-icons";
import { motion } from "framer-motion";
import { useEffect, useState } from "react";
import elearn from "../assets/elearn.jpg";
import Button from "./Button";
import NewsletterCard from "./NewsletterCard";
import Footer from "./Footer";
import FooterBottom from "./FooterBottom";
import { Link } from "react-router-dom";

const CountUpNumber = ({ target, duration = 1000 }) => {
  const [count, setCount] = useState(0);

  useEffect(() => {
    let start = 0;
    const end = parseInt(target);
    if (start >= end) return;

    const step = () => {
      start += 1;
      setCount(start);
      if (start < end) {
        setTimeout(step, Math.max(Math.floor(duration / end), 10));
      }
    };

    step();
  }, [target, duration]);

  return <span>{count}</span>;
};

const HeroSection = () => {
  const [coursesCount, setCoursesCount] = useState(0);
  const [enrolledCourses, setEnrolledCourses] = useState(0);
  const [activeLearners, setActiveLearners] = useState(0);
  const [expanded, setExpanded] = useState(null);

  const toggleExpand = (service) => {
    setExpanded((prev) => (prev === service ? null : service));
  };

  useEffect(() => {
    fetch("http://localhost:3000/api/stats")
      .then((res) => res.json())
      .then((data) => {
        setCoursesCount(data.courses || 0);
        setEnrolledCourses(data.enrolledCourses || 0);
        setActiveLearners(data.activeLearners || 0);
      })
      .catch((err) => console.error("Error fetching stats:", err));
  }, []);

  return (
    <>
      {/* Hero Banner */}
      <section
        id="home"
        className="relative h-[845px] sm:h-[545px] md:h-[435px] lg:h-[570px] overflow-hidden bg-slate-600 w-full"
      >
        <div className="relative z-10 flex flex-col md:flex-row items-center justify-between w-full h-full px-6 py-8 md:py-0">
          <div className="flex flex-col mx-auto text-center justify-center h-full md:w-1/2 md:text-left md:mx-0 md:-mt-12 lg:mt-0 md:pl-8">
            <motion.h1
              initial={{ x: -100, opacity: 0 }}
              animate={{ x: 0, opacity: 1 }}
              transition={{ duration: 0.8, ease: "easeOut" }}
              className="text-white text-3xl sm:text-4xl md:text-5xl font-bold mb-6"
            >
              Empowering{" "}
              <span className="text-cyan-400">Future Innovators</span> Worldwide.
            </motion.h1>
            <motion.p
              initial={{ x: -100, opacity: 0 }}
              animate={{ x: 0, opacity: 1 }}
              transition={{ duration: 1, ease: "easeOut", delay: 0.2 }}
              className="text-white text-base sm:text-2xl mb-4"
            >
              NomsoEdu empowers learners to acquire modern tech and professional
              skills through hands-on, flexible online learning. Learn from
              industry experts, collaborate with a global community, and gain
              real-world experience through guided projects and certifications.
            </motion.p>
            <motion.div
              initial={{ x: -100, opacity: 0 }}
              animate={{ x: 0, opacity: 1 }}
              transition={{ duration: 1.2, ease: "easeOut", delay: 0.4 }}
            >
              <Link to="/courses">
                <Button
                  text="Explore Courses"
                  className="bg-cyan-600 text-white px-8 py-3 mt-4 rounded-full hover:bg-cyan-700 font-semibold cursor-pointer"
                />
              </Link>
            </motion.div>
          </div>
          <div className="flex justify-center items-center md:w-1/2 w-full h-full">
            <div className="relative w-[95vw] sm:w-[400px] md:w-[450px] md:mr-8 mx-auto mt-8 md:mt-1 lg:mt-1 scale-y-[0.92]">
              <img
                src={elearn}
                alt="education"
                className="w-[95vw] sm:w-full h-auto object-cover shadow-lg rounded-tr-[60px]"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section id="features" className="py-12 w-full">
        <div className="max-w-7xl mx-auto px-4 text-center">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 text-left">
            <div className="border border-gray-400 p-6 rounded-lg bg-white shadow-md">
              <h3 className="text-xl font-semibold mb-2">
                Courses{" "}
                <FontAwesomeIcon icon={faBookOpen} className="text-blue-500 ml-2" />
              </h3>
              <p className="font-bold text-2xl">
                <CountUpNumber target={coursesCount} />
              </p>
            </div>

            <div className="border border-gray-400 p-6 rounded-lg bg-white shadow-md">
              <h3 className="text-xl font-semibold mb-2">
                Enrolled Courses{" "}
                <FontAwesomeIcon icon={faClipboardCheck} className="text-blue-500 ml-2" />
              </h3>
              <p className="font-bold text-2xl">
                <CountUpNumber target={enrolledCourses} />
              </p>
            </div>

            <div className="border border-gray-400 p-6 rounded-lg bg-white shadow-md">
              <h3 className="text-xl font-semibold mb-2">
                Active Learners{" "}
                <FontAwesomeIcon icon={faUsers} className="text-blue-500 ml-2" />
              </h3>
              <p className="font-bold text-2xl">
                <CountUpNumber target={activeLearners} />
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Services Section */}
      <section id="services" className="py-20 w-full">
        <div className="max-w-7xl mx-auto px-4 text-center">
          <h2 className="text-2xl sm:text-xl md:text-2xl lg:text-4xl font-bold -mt-10 mb-8">
            Our Services
          </h2>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 text-left">
            <div className="p-6 rounded-lg bg-blue-100 shadow-md">
              <h3 className="text-xl font-semibold mb-2">
                <FontAwesomeIcon icon={faBookOpen} className="text-blue-500 mr-2" />
                Online Courses
              </h3>
              <p>
                Learn at your own pace with access to a wide range of professional
                courses.
              </p>
              {expanded === "courses" && (
                <p className="mt-2">
                  Each course includes interactive lessons, practical projects, and
                  certification upon completion.
                </p>
              )}
              <Button
                onClick={() => toggleExpand("courses")}
                text={
                  <span className="flex items-center gap-2">
                    {expanded === "courses" ? "Show Less" : "Learn More"}
                    <FontAwesomeIcon icon={faArrowRight} className="text-blue-500" />
                  </span>
                }
                className="text-blue-500 mt-4 px-4 py-1 border border-gray-400 font-semibold cursor-pointer"
              />
            </div>

            <div className="p-6 rounded-lg bg-blue-100 shadow-md">
              <h3 className="text-xl font-semibold mb-2">
                <FontAwesomeIcon icon={faUsers} className="text-blue-500 mr-2" />
                Live Training & Mentorship
              </h3>
              <p>
                Join our live virtual sessions and mentorship programs with expert
                instructors.
              </p>
              {expanded === "mentorship" && (
                <p className="mt-2">
                  Interactive learning with feedback, collaboration, and personalized
                  career guidance.
                </p>
              )}
              <Button
                onClick={() => toggleExpand("mentorship")}
                text={
                  <span className="flex items-center gap-2">
                    {expanded === "mentorship" ? "Show Less" : "Learn More"}
                    <FontAwesomeIcon icon={faArrowRight} className="text-blue-500" />
                  </span>
                }
                className="text-blue-500 mt-4 px-4 py-1 border border-gray-400 font-semibold cursor-pointer"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Why Choose Us */}
      <section id="why-choose" className="bg-slate-600 py-12 w-full mt-10">
        <div className="max-w-7xl mx-auto px-4 text-center">
          <h2 className="text-2xl sm:text-xl md:text-2xl lg:text-4xl font-bold mb-10 text-white">
            Why Choose NomsoEdu?
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 text-left">
            <div className="p-6 rounded-lg bg-blue-100 shadow-md">
              <h3 className="text-xl font-semibold mb-2">
                <FontAwesomeIcon
                  icon={faCheckCircle}
                  className="text-blue-500 mr-2 text-4xl"
                />
                Expert Instructors
              </h3>
              <p>Learn from certified professionals and industry experts.</p>
            </div>
            <div className="p-6 rounded-lg bg-blue-100 shadow-md">
              <h3 className="text-xl font-semibold mb-2">
                <FontAwesomeIcon
                  icon={faCheckCircle}
                  className="text-blue-500 mr-2 text-4xl"
                />
                Flexible Learning
              </h3>
              <p>Study anytime, anywhere — self-paced or live classes.</p>
            </div>
            <div className="p-6 rounded-lg bg-blue-100 shadow-md">
              <h3 className="text-xl font-semibold mb-2">
                <FontAwesomeIcon
                  icon={faCheckCircle}
                  className="text-blue-500 mr-2 text-4xl"
                />
                Recognized Certification
              </h3>
              <p>Earn certificates upon course completion to boost your CV.</p>
            </div>
            <div className="p-6 rounded-lg bg-blue-100 shadow-md">
              <h3 className="text-xl font-semibold mb-2">
                <FontAwesomeIcon
                  icon={faCheckCircle}
                  className="text-blue-500 mr-2 text-4xl"
                />
                Supportive Community
              </h3>
              <p>Join a community of learners and mentors for collaboration.</p>
            </div>
          </div>
        </div>
      </section>

      {/* Newsletter + Footer */}
      <section className="relative bg-slate-900 w-full min-h-[200px] overflow-hidden">
        <div className="max-w-[90rem] mx-auto text-center px-4 lg:px-6">
          <div className="relative z-10 flex flex-col lg:flex-row items-center justify-between w-full h-full px-4 sm:px-6 md:px-2 lg:px-6 py-2">
            <div className="flex justify-center items-center w-full md:mt-1 lg:mt-3">
              <div className="relative mb-1 lg:mr-10 lg:mb-9 w-full md:w-[95%] lg:w-full">
                <NewsletterCard />
              </div>
            </div>
            <div className="flex flex-col justify-center items-center mt-3 h-auto w-full text-center md:text-left md:items-start md:w-full lg:w-1/2 lg:ml-5 md:mt-2 lg:mt-3">
              <Footer />
            </div>
          </div>
        </div>
      </section>

      <section>
        <FooterBottom />
      </section>
    </>
  );
};

export default HeroSection;
