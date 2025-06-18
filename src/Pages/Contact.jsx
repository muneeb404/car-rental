import { useState } from "react";
import Footer from "../components/Footer";
import HeroPages from "../components/HeroPages";

function Contact() {
  const [successMessage, setSuccessMessage] = useState("");
  const [errorMessage, setErrorMessage] = useState("");

  return (
    <>
      <section className="contact-page">
        <HeroPages name="Contact" />
        <div className="container">
          <div className="contact-div">
            <div className="contact-div__text">
              <h2>Need additional information?</h2>
              <p>
                A multifaceted professional skilled in multiple fields of
                research, development as well as a learning specialist. Over 15
                years of experience.
              </p>
              <a href="/">
                <i className="fa-solid fa-phone"></i>&nbsp; (123) 456-7869
              </a>
              <a href="/">
                <i className="fa-solid fa-envelope"></i>&nbsp;
                carrental@xyz.com
              </a>
              <a href="/">
                <i className="fa-solid fa-location-dot"></i>&nbsp; Lahore, Pakistan
              </a>
            </div>

            <div className="contact-div__form">
              <form
                action="https://api.web3forms.com/submit"
                method="POST"
                onSubmit={() => {
                  setSuccessMessage("Message Sent Successfully!");
                  setTimeout(() => setSuccessMessage(""), 4000);
                }}
              >
                <input type="hidden" name="access_key" value="" />
                <input type="hidden" name="subject" value="New Contact Form Submission" />
                <input type="hidden" name="redirect" value="https://web3forms.com/success" />

                <label>
                  Full Name <b>*</b>
                </label>
                <input
                  type="text"
                  name="name"
                  placeholder='E.g: "Muneeb Ahmad"'
                  required
                />

                <label>
                  Email <b>*</b>
                </label>
                <input
                  type="email"
                  name="email"
                  placeholder="youremail@example.com"
                  required
                />

                <label>
                  Tell us about it <b>*</b>
                </label>
                <textarea
                  name="message"
                  placeholder="Write Here.."
                  required
                ></textarea>

                <button type="submit">
                  <i className="fa-solid fa-envelope-open-text"></i>&nbsp; Send
                  Message
                </button>

                {/* Optional Feedback Message */}
                {successMessage && <p style={{ color: "green" }}>{successMessage}</p>}
                {errorMessage && <p style={{ color: "red" }}>{errorMessage}</p>}
              </form>
            </div>
          </div>
        </div>

        <div className="book-banner">
          <div className="book-banner__overlay"></div>
          <div className="container">
            <div className="text-content">
              <h2>Book a car by getting in touch with us</h2>
              <span>
                <i className="fa-solid fa-phone"></i>
                <h3>(123) 456-7869</h3>
              </span>
            </div>
          </div>
        </div>
        <Footer />
      </section>
    </>
  );
}

export default Contact;
