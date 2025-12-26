import React, { useState } from "react";
import "./Contact.css";


export default function Contact() {
  const [submitted, setSubmitted] = useState(false);

  return (
    <section className="contact">
      <h2 className="title">Contact Me</h2>

      <div className="contact-container">
        
        {/* LEFT SIDE – CONTACT INFO */}
          <div className="contact-left">
              <h3>Let's Talk</h3>
              <p>You can contact me anytime through:</p>
              <p>
                <strong>Email:</strong>{" "}
                <a href="mailto:krishna@gmail.com">
                  damini.1072@gmail.com
                </a>
              </p>
              <p>
                💬 Feel free to drop me a message, connect on LinkedIn, or just say hi!  
                I usually respond within a day. 
              </p>
          </div>


        {/* RIGHT SIDE – FORM */}
        {!submitted ? (
          <form
            className="contact-form"
            action="https://formsubmit.co/el/fopixa"
            method="POST"
            onSubmit={() => setSubmitted(true)}
          >
            {/* FormSubmit config */}
            <input type="hidden" name="_captcha" value="false" />
            <input type="hidden" name="_template" value="table" />
            <input
              type="hidden"
              name="_subject"
              value="New Portfolio Message"
            />
            <input type="text" name="_honey" style={{ display: "none" }} />

            <div className="input-group">
              <label>Name</label>
              <input type="text" name="name" required />
            </div>

            <div className="input-group">
              <label>Email</label>
              <input type="email" name="email" required />
            </div>

            <div className="input-group">
              <label>Message</label>
              <textarea name="message" required />
            </div>

            <button type="submit" className="send-btn">
               <svg className="send-icon"
                    xmlns="http://www.w3.org/2000/svg"
                    viewBox="0 0 24 24"
                    width="24"
                    height="24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="1.8"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    aria-hidden="true"
                >
                 <path d="M22 2L11 13" />
                 <path d="M22 2L15 22l-4-9-9-4 20-7z" />
               </svg>

              Send Message
            </button>
          </form>
        ) : (
          <div className="success-message">
            <h3>✉️ Message Sent Successfully!</h3>
            <p>Thank you for reaching out. I’ll get back to you soon.</p>
          </div>
        )}
      </div>
    </section>
  );
}
