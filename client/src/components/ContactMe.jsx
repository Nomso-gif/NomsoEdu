import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import {
  faPaperPlane,
  faHeadset,
  faPhone,
  faClock,
  faEnvelope,
} from "@fortawesome/free-solid-svg-icons";
import Button from "./Button";
import contact from "../assets/contact.jpg";
import contact1 from "../assets/contact1.jpg";
import customer2 from "../assets/customer2.jpg";
import ContactusForm from "./ContactusForm";
import NewsletterCard from "./NewsletterCard";
import Footer from "./Footer";
import FooterBottom from "./FooterBottom";

const ContactMe = () => {
  const handleClick = () => {
    alert("You clicked me");
  };

  return (
    <>
      <section className="relative h-[345px] sm:h-[540px] md:h-[280px] lg:h-[350px] [@media(min-width:1024px)_and_(max-width:1279px)]:h-[340px] bg-slate-900 py-12 px-6 md:px-12 overflow-hidden">
        <img
          src={contact1}
          alt="Background"
          className="absolute inset-0 w-full h-full object-cover opacity-30"
        />
        <div className="relative max-w-7xl mx-auto px-4 text-left">
          <h1 className="text-3xl sm:text-xl md:text-2xl lg:text-5xl font-bold mb-6 text-white font-Poetsen">
            Contact Us
          </h1>
          <p className="text-lg sm:text-lg md:text-xl lg:text-xl text-white mb-4 leading-relaxed">
            We’d love to hear from you! <br /> Whether you have questions,
            feedback, or need support, <br /> the NomsoEdu team is here to help.
            Reach out anytime—we’re just a message away.
          </p>
        </div>
      </section>

      <section id="features" className="bg-gray-200 py-6 w-full">
        <div className="max-w-7xl mx-auto px-4 text-center">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 text-center">
            {/* Card 1 */}
            <div className="p-4 rounded-lg bg-slate-900 border border-gray-300 shadow-lg">
              <h3 className="text-xl font-bold text-white mb-3 flex flex-col items-center">
                <FontAwesomeIcon
                  icon={faHeadset}
                  className="text-white text-3xl mb-1"
                />
                Customer Support
              </h3>
              <p className="text-white text-sm">
                Our dedicated support team is always ready to assist with any
                questions, technical issues, or guidance you may need. We’re
                here to make sure your experience is smooth, reliable, and
                stress-free.
              </p>
              <p className="text-white text-base mt-4 flex items-center justify-center gap-2">
                <FontAwesomeIcon icon={faEnvelope} className="text-white" />
                ndukwenomso@yahoo.com
              </p>
            </div>

            {/* Card 2 */}
            <div className="p-4 rounded-lg bg-white border border-gray-300 shadow-lg">
              <h3 className="text-xl font-bold mb-3 flex flex-col items-center">
                <FontAwesomeIcon
                  icon={faPaperPlane}
                  className="text-slate-900 text-3xl mb-1"
                />
                Feedback & Suggestions
              </h3>
              <p className="text-sm text-gray-800">
                Your feedback helps us grow. We’re constantly improving and
                value your insights to serve you better.
              </p>
              <div className="mt-4 space-y-2 text-base">
                <p className="flex items-center justify-center gap-2 text-black">
                  <FontAwesomeIcon icon={faPhone} />
                  +234 708 558 0475
                </p>
                <p className="flex items-center justify-center gap-2 text-black">
                  <FontAwesomeIcon icon={faEnvelope} />
                  ndukwenomso@yahoo.com
                </p>
              </div>
            </div>
            {/* Card 3 */}
            <div className="p-4 rounded-lg bg-white border border-gray-300 shadow-lg">
              <h3 className="text-xl font-bold mb-3 flex flex-col items-center">
                <FontAwesomeIcon
                  icon={faClock}
                  className="text-slate-900 text-3xl mb-1"
                />
                We’re Here 24/7
              </h3>
              <p className="text-sm text-gray-800 mb-4">
                Our team is available around the clock to support your shipping
                needs, whenever you need us.
              </p>
              <p>Monday-Sunday : 8am-5pm</p>
            </div>
          </div>
        </div>
      </section>
      <section id="features" className="bg-gray-200 py-12 w-full mt-1">
        <div className="w-full mx-auto px-2 sm:px-4 md:px-4 lg:px-6 text-left">
          <h2 className="text-left text-xl sm:text-xl md:text-2xl lg:text-4xl font-bold mb-3 text-black">
            We're Here – Get in Touch
          </h2>
          <p className="text-lg md:text-xl mx-2 md:mx-0 mb-9">
            We'd love to hear from you! Please fill out the contact form, and
            our <br /> team will get back to you as soon as possible.
          </p>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-3 sm:gap-4 items-stretch w-full mx-auto">
            <div className="flex justify-center items-stretch px-1 sm:px-0">
              <img
                src={customer2}
                alt="customer"
                className="w-full h-full object-cover rounded-2xl shadow-lg"
              />
            </div>
            {/* Contact Form Section */}
            <div className="flex justify-center items-stretch px-1 sm:px-0">
              <div className="p-4 sm:p-6 rounded-lg bg-white shadow-lg w-full mx-auto h-full">
                <div className="relative h-full">
                  <ContactusForm />
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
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
        <div>
          <FooterBottom />
        </div>
      </section>
    </>
  );
};

export default ContactMe;
