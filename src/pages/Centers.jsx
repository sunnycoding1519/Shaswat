import { useState } from "react";
import "../style/Centers.css";

const centers = [
  {
    id: 1,
    city: "Lucknow",
    name: "Shashwat Chikitsa – Lucknow",
    address:
      "1/639,sec-J,Janki Mor, Near Gudmba Police Station,Jankipuram,Lucknow – 226026",
    phone: "+91 73550 95660",
    timing: "Mon – Sat : 8:00 AM – 4:00 PM",
    image: "/Images/centers/center UP.jpeg",
    map:
      "https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d5975.778133642752!2d80.94156777770996!3d26.913884999999997!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x399957c2c3d0fd13%3A0x871ab3b0fedf760!2sJankipuram%2C%20Lucknow!5e1!3m2!1sen!2sin!4v1767985897468!5m2!1sen!2sin",
    scripturl:
      "https://script.google.com/macros/s/AKfycbxaI8p4I87OKFh9eEsr9lPkqAQTlIqBNTlwdnL3n0B1gx_492vTKswJdvR2i1s288O5/exec"
  },
  {
    id: 2,
    city: "Ajmer",
    name: "Shashwat Wellness & Organ Service Centre – Ajmer",
    address:
      "Krishnpura,vp.O-Bithur,Via-Rajgarh,Ajmer,Rajasthan-305205",
    phone: "+91 8619452121 (Laxman Singh)",
    timing: "ONLY SUNDAY : 9:00 AM – 5:00 PM ",
    image: "/Images/centers/centers 2.jpeg",
    map:
      "https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3573.1136728657007!2d74.6180165!3d26.41980805!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x396be0ca268ef1bb%3A0xd5ce70f16947a2e!2sKishanpura%2C%20Chandra%20Vardai%20Nagar%2C%20Ajmer%2C%20Rajasthan%20305003!5e0!3m2!1sen!2sin!4v1768834469547!5m2!1sen!2sin\" width=\"600\" height=\"450\" style=\"border: 0;\" allowfullscreen=\"\" loading=\"lazy\" referrerpolicy=\"no-referrer-when-downgrade\"></iframe>",
    scripturl:
      "https://script.google.com/macros/s/AKfycbzlf7w0rtA48x_dnZD_zirl4SGQ94j6bxotxpXKbWrQZYx6c6h70iPm7G9lbrOiy2KPdA/exec"
  },
  {
    id: 3,
    city: "Kanpur",
    name: "Panchvidhi Shashwat Chikitsa Kendra – Kanpur",
    address:
      "M.I.G-8,Barra-6,Kanpur Nagar(UP)– 208027",
    phone: "Dr.Anoop Kushwaha (+91 9559906407)",
    timing: "Mon – Sat : 8:00 AM – 4:00 PM",
    image: "/Images/centers/Kanpur.jpg",
    /*map:
      "https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d5975.778133642752!2d80.94156777770996!3d26.913884999999997!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x399957c2c3d0fd13%3A0x871ab3b0fedf760!2sJankipuram%2C%20Lucknow!5e1!3m2!1sen!2sin!4v1767985897468!5m2!1sen!2sin",
    scripturl:
      "https://script.google.com/macros/s/AKfycbxaI8p4I87OKFh9eEsr9lPkqAQTlIqBNTlwdnL3n0B1gx_492vTKswJdvR2i1s288O5/exec"*/
  },
  {
    id: 4,
    city: "Ghaziabad",
    name: "Shashwat Chikitsa Kendra – Ghaziabad",
    address: "42-g,Nyay Khand-3,Indirapuram,Ghaziabad(UP)– 201014",
    phone: "Dr.Swami Bhakti Parkash(+91 9711147989/+91 9312158400)",
    timing: "Mon – Sat : 8:00 AM – 4:00 PM",
    image: "/Images/centers/Gajiyabadh.jpeg",
    /*map:
      "https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d5975.778133642752!2d80.94156777770996!3d26.913884999999997!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x399957c2c3d0fd13%3A0x871ab3b0fedf760!2sJankipuram%2C%20Lucknow!5e1*/
  },
  {
    id: 5,
    city: "Nagpur",
    name: "Shashwat Chikitsa Kendra – Nagpur",
    address: "Basement Shop no.3,Amar jyoti complex, Near Metro scan Pathology lab, Wardha Road,Dhantoli, Nagpur-440012",
    phone: "(+91 9607395252/+91 7709856858)",
    timing: "Mon – Sat : 8:00 AM – 4:00 PM",
    image: "/Images/centers/nagpur.jpeg",
    /*map:
      "https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d5975.778133642752!2d80.94156777770996!3d26.913884999999997!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x399957c2c3d0fd13%3A0x871ab3b0fedf760!2sJankipuram%2C%20Lucknow!5e1*/
  },
  {
    id: 6,
    city: "Muzaffarpur",
    name: "Shashwat Chikitsa Wellness Centre – Muzaffarpur",
    address: "Maa Complex 2nd Floor, Bhagwanpur Chowk,Inside SBI Branch Sri Rampuri,Gali No.1,Muzaffarpur, Bihar-842001",
    phone: "+91 8235159351",
    timing: "Mon – Sat : 8:00 AM – 4:00 PM",
    image: "/Images/centers/muzzfarpur.jpeg",
  },
  {
    id: 7,
    city: "बलिया",
    name: "शाश्वत WELLNESS धाम –,बलिया",
    address: "चिरैया मोड़ - बैरिया ,बलिया  उत्तर प्रदेश 221001",
    phone: "+91 8887994521/ +91 9452374932",
    timing: "Mon – Sat : 8:00 AM – 4:00 PM",
    image: "/Images/centers/sikar.jpeg",

  }
];

export default function Centers() {
  const [selectedCity, setSelectedCity] = useState(centers[0].city);

  const [formData, setFormData] = useState({
    name: "",
    phone: "",
    message: ""
  });

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  // ✅ ONLY REQUIRED UPDATE (fetch added)
  const handleSubmit = (e, center) => {
    e.preventDefault();

    fetch(center.scripturl, {
      method: "POST",
      headers: {
        "Content-Type": "application/x-www-form-urlencoded"
      },
      body: new URLSearchParams({
        name: formData.name,
        phone: formData.phone,
        message: formData.message
      })
    })
      .then(() => {
        alert(`Enquiry sent for ${center.name}`);
        setFormData({ name: "", phone: "", message: "" });
      })
      .catch(() => {
        alert("Something went wrong");
      });
  };

  return (
    <section className="centers-page">
      <h2 className="centers-title">हमारे चिकित्सा केंद्र</h2>
      <p className="centers-subtitle">
        भारत के विभिन्न स्थानों पर उपलब्ध शाश्वत चिकित्सा केंद्र
      </p>

      {/* CITY DROPDOWN */}
      <div className="center-filter">
        <select
          value={selectedCity}
          onChange={(e) => setSelectedCity(e.target.value)}
        >
          {centers.map((center) => (
            <option key={center.id} value={center.city}>
              {center.city}
            </option>
          ))}
        </select>
      </div>

      <div className="centers-grid">
        {centers
          .filter((center) => center.city === selectedCity)
          .map((center) => (
            <div className="center-card" key={center.id}>
              {/* LEFT */}
              <div className="center-left">
                <img src={center.image} alt={center.name} />
                <h3>📍 {center.name}</h3>
                <p>
                  <strong>🏥 Address:</strong> {center.address}
                </p>
                <p>
                  <strong>📞 Contact:</strong> {center.phone}
                </p>
                <p>
                  <strong>🕒 Timing:</strong> {center.timing}
                </p>
              </div>

              {/* RIGHT */}
              <div className="center-right">
                <iframe
                  src={center.map}
                  loading="lazy"
                  title={center.name}
                ></iframe>

                <form
                  className="enquiry-form"
                  onSubmit={(e) => handleSubmit(e, center)}
                >
                  <h4>Center Enquiry</h4>

                  <input
                    type="text"
                    name="name"
                    placeholder="Your Name"
                    value={formData.name}
                    onChange={handleChange}
                    required
                  />

                  <input
                    type="tel"
                    name="phone"
                    placeholder="Phone Number"
                    value={formData.phone}
                    onChange={handleChange}
                    required
                  />

                  <textarea
                    name="message"
                    placeholder="Your Query"
                    value={formData.message}
                    onChange={handleChange}
                  ></textarea>

                  <button type="submit">Submit Enquiry</button>
                </form>
              </div>
            </div>
          ))}
      </div>
    </section>
  );
}
