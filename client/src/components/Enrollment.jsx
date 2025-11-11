import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import {
  faArrowRight,
  faClock,
  faLock,
  faTrophy,
  faLightbulb,
  faPhone,
  faEnvelope,
} from "@fortawesome/free-solid-svg-icons";
import enrollment from "../assets/enrollment.jpg";
import { Link } from "react-router-dom";
import Button from "./Button";
import NewsletterCard from "./NewsletterCard";
import Footer from "./Footer";
import FooterBottom from "./FooterBottom";

const Enrollment = () => {
  return (
    <>
         <section className="relative min-h-[350px] bg-slate-900 py-12 px-6 md:px-12 overflow-hidden">
        <img
          src={enrollment}
          alt="Background"
          className="absolute inset-0 w-full h-full object-cover opacity-30"
        />
        <div className="relative max-w-7xl mx-auto px-4 text-left">
          <h1 className="text-3xl sm:text-xl md:text-2xl lg:text-5xl font-bold mb-6 text-white font-Poetsen">
            Your Future Starts Here
          </h1>
          <h3 className="text-xl sm:text-xl md:text-2xl lg:text-xl text-white mb-3 leading-relaxed">
            Start your learning journey with NomsoEdu. <br /> Enrollment is
            simple and takes just a few steps.
          </h3>
        </div>
      </section>
       <section id="features" className="bg-gray-200 py-9 w-full mt-1">
        <div className="max-w-7xl mx-auto px-7 text-left">
          <h2 className="text-center text-2xl sm:text-xl md:text-2xl lg:text-4xl font-bold mb-7 text-black">
            Eligibility / Requirements
          </h2>
          <p className="text-lg sm:text-xl md:text-xl lg:text-lg text-black mb-3 leading-relaxed">
            At NomsoEdu, we believe learning should be open to everyone. Our
            enrollment process is simple, and there are no strict barriers to
            entry. <br />
            <p className="font-bold">Who can enroll: </p> Students,
            professionals, or lifelong learners who want to gain knowledge and
            grow their skills. (Suitable for ages 13 and above.)
            <br />
            <p className="font-bold">Level / Prerequisites:</p> No prior
            qualifications are required. Beginners are welcome, and advanced
            learners can also find suitable courses. <br />
            <p className="font-bold">Documents needed:</p>
            All you need is a valid email address to create your account.
          </p>
        </div>
      </section>
      <section id="features" className="bg-white py-9 w-full mt-1">
  <div className="max-w-7xl mx-auto px-7 text-center">
    <h2 className="text-2xl sm:text-xl md:text-2xl lg:text-4xl font-bold mb-7 text-black">
      Step-by-Step Enrollment Process
    </h2>
    <div className="text-lg sm:text-xl md:text-xl lg:text-lg text-black mb-6 leading-relaxed text-left space-y-3">
      <p><span className="font-bold">Step 1:</span> Browse our available courses and choose the one that interests you.</p>
      <p><span className="font-bold">Step 2:</span> View the course details (including lessons, requirements, and whether it’s free or paid).</p>
      <p><span className="font-bold">Step 3:</span> Click the <span className="italic">Enroll</span> button.</p>
      <p>
        <span className="font-bold">Step 4: </span>  
        If it’s a free course, you’ll be enrolled immediately.  
        If it’s a paid course, you’ll be directed to complete your payment before enrollment is confirmed.
      </p>
    </div>
    <div className="mt-6">
      <Link to="/courses">
        <Button
          text="Browse Courses"
          className="bg-cyan-600 hover:bg-cyan-700 text-white px-8 py-3 rounded-xl font-semibold shadow-md"
        />
      </Link>
    </div>
  </div>
</section>
      {/* Support Section */}
      <section id="features" className="bg-gray-200 py-12 w-full">
        <div className="max-w-6xl mx-auto px-2 text-center">
          <h2 className="text-2xl sm:text-xl md:text-2xl lg:text-4xl font-bold mb-7 text-black">
            Support / Help Section
          </h2>
          <p className="text-lg sm:text-xl md:text-lg lg:text-xl">
            Need help with enrollment? Contact our support team.
          </p>
          <div className="flex flex-col mt-3.5 sm:flex-row justify-center sm:gap-10 text-lg sm:text-xl md:text-lg lg:text-xl text-center w-full">
            <p className="text-black text-lg mt-1">
              <FontAwesomeIcon icon={faPhone} className="text-black mr-2" />
              +234 708 558 0475
            </p>
            <p className="text-black text-lg mt-1">
              <FontAwesomeIcon icon={faEnvelope} className="text-black mr-2" />
              ndukwenomso@yahoo.com
            </p>
          </div>
        </div>
      </section>

      {/* Newsletter & Footer */}
      <section
        id="home"
        className="relative h-[835px] sm:h-[545px] md:h-[435px] lg:h-[280px] 
                   [@media(min-width:375px)_and_(max-width:639px)]:h-[840px]
                   [@media(width:320px)]:h-[870px]
                   [@media(width:425px)]:h-[810px]  
                   [@media(min-width:1024px)_and_(max-width:1279px)]:h-[300px] 
                   overflow-hidden bg-slate-900 w-full"
      >
        <div className="max-w-[90rem] mx-auto text-center px-4 lg:px-6">
          <div className="relative z-10 flex flex-col lg:flex-row items-center justify-between w-full h-full px-4 sm:px-6 md:px-2 lg:px-6 py-2 md:py-1">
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

export default Enrollment;
