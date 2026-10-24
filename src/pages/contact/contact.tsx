import Header from "../../core/header/header";
import Footer from "../../core/footer/footer";

function ContactPage() {
  return (
    <main className="contact-main-container">
      <Header sectionName="ΕΠΙΚΟΙΝΩΝΙΑ" />

      <div className="midle-container">
        <div className="phone-container">
          <span>☎</span>
          <p className="tag-container">Τηλέφωνο</p>
          <p className="info-container">2310 766 269</p>
        </div>
        <div className="email-container">
          <span>✉️</span>
          <p className="tag-container">Email</p>
          <p className="info-container">magazi@gmail.com</p>
        </div>
        <div className="adress-container">
          <span>🧭</span>
          <p className="tag-container">Διεύθυνση</p>
          <p className="info-container">Ανδρέα Παπανδρέου 62, Κορδελιό 56334</p>
        </div>
      </div>
      <div className="map-extra-info-container">
        <div className="map-container">
          <iframe
            src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3026.164207255266!2d22.891889976271276!3d40.670350740164004!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x14a83a1a090543db%3A0xf2a4cb2e6011a326!2zzpHOvc60z4HOrc6xIM6gzrHPgM6xzr3OtM-Bzq3Ov8-FIDYyLCDOlc67zrXPhc64zq3Pgc65zr8gzprOv8-BzrTOtc67zrnPjCA1NjMgMzQ!5e0!3m2!1sel!2sgr!4v1791474283416!5m2!1sel!2sgr"
            loading="lazy"
          ></iframe>
        </div>
        <form className="request-form">
          <input type="text" placeholder="Όνομα*" required />
          <input type="text" placeholder="Επίθετο*" required />
          <input type="email" placeholder="Email*" required />
          <input type="text" placeholder="Θέμα" />
          <textarea
            placeholder="Μύνημα*"
            maxLength={100}
            minLength={2}
            rows={5}
            required
          />
          <button type="submit" className="submit-button">
            Αποστολή
          </button>
        </form>
      </div>
      <Footer />
    </main>
  );
}

export default ContactPage;
