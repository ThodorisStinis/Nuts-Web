import Header from "../../core/header/header";
import shopPhoto from "../../shared/photos/shops/nikopolidou_store_01.png";
import { Link } from "react-router-dom";
import Footer from "../../core/footer/footer";
import { useState } from "react";

function StorePage() {
  const [showImages, setShowImages] = useState(false);

  function changeTheCurrentState() {
    setShowImages(!showImages);

    if (!showImages) {
      window.scrollBy({
        top: 500,
        behavior: "smooth",
      });
    }
  }

  return (
    <>
      <Header sectionName="ΚΑΤΑΣΤΗΜΑΤΑ" />
      <main className="storePage-container">
        <div className="info-container">
          <div className="shop-image-container">
            <img src={shopPhoto} alt="Shop" className="shop-image" />
          </div>
          <div className="details-container">
            <h2 className="info-header">Νικοπολίδου | Ανδρεά Παπανδρέου 62</h2>
            <div>
              <span className="adress-span">Διεύθυνση: </span>
              <Link
                to="https://www.xo.gr/maps/anazitisi-diefthynsis/papandreou-andrea-62-eleftherio-kordelio-56334/"
                target="_blank"
                className="adress-link"
              >
                Ανδρέα Παπανδρέου 62, Νικοπολίδου Ελένη
              </Link>
            </div>
            <div>
              <span className="number-span">Τηλέφωνο: </span>
              <span>2310 766 269</span>
            </div>
            <div>
              <span className="email-span">Email: </span>
              <span>nikopolidouNuts@gmail.com</span>
            </div>
            <div>
              <span className="workTime-span">Ώρες λειτουργίας: </span>
              <span>
                Δευτ.-Παρ.: 09.00-14.00 & 17.00-21.00 |<br />
                Σαβ.: 09.00-15.00
              </span>
            </div>

            <button
              className="more-info-button"
              onClick={changeTheCurrentState}
            >
              Περισσότερα
            </button>
          </div>
        </div>
        <div>
          {showImages && (
            <div className="created-by-more-button">
              <img src={shopPhoto} alt="showed" className="shopPhoto" />
              <img src={shopPhoto} alt="showed" className="shopPhoto" />
              <img src={shopPhoto} alt="showed" className="shopPhoto" />
              <img src={shopPhoto} alt="showed" className="shopPhoto" />
              <img src={shopPhoto} alt="showed" className="shopPhoto" />
              <img src={shopPhoto} alt="showed" className="shopPhoto" />
              <img src={shopPhoto} alt="showed" className="shopPhoto" />
              <img src={shopPhoto} alt="showed" className="shopPhoto" />
              <img src={shopPhoto} alt="showed" className="shopPhoto" />
              <img src={shopPhoto} alt="showed" className="shopPhoto" />
              <img src={shopPhoto} alt="showed" className="shopPhoto" />
              <img src={shopPhoto} alt="showed" className="shopPhoto" />
              <img src={shopPhoto} alt="showed" className="shopPhoto" />
              <img src={shopPhoto} alt="showed" className="shopPhoto" />
              <img src={shopPhoto} alt="showed" className="shopPhoto" />
            </div>
          )}
        </div>
        <Footer />
      </main>
    </>
  );
}

export default StorePage;
