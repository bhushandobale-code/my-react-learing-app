import { useEffect, useState } from "react";
import "../styles/Contact.css";

function Contact() {
  const [contacts, setContacts] = useState([]);

  useEffect(() => {
    fetch("http://localhost:8080/api/pages/type/CONTACT")
      .then((res) => res.json())
      .then((data) => setContacts(data))
      .catch((err) => console.error("Error fetching Contact page:", err));
  }, []);

  return (
    <div className="contact-container">
      <h1 className="contact-heading">Contact Us</h1>

      {contacts.length === 0 ? (
        <div className="contact-box">
          <p>No contact details found.</p>
        </div>
      ) : (
        <div className="contact-grid">
          {contacts.map((item) => (
            <div className="contact-box" key={item.id}>
              <h2>{item.title}</h2>
              {item.extraInfo && (
                <p className="contact-extra">{item.extraInfo}</p>
              )}
              <p>{item.content}</p>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}

export default Contact;
