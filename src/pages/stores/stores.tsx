import Header from "../../core/header/header";
import shopPhoto01 from "../../shared/photos/shops/nikopolidou_store_01.png";
import shopPhoto02 from "../../shared/photos/shops/nikopolidou_store_02.png";
import shopPhoto03 from "../../shared/photos/shops/nikopolidou_store_03.png";
import shopPhoto04 from "../../shared/photos/shops/nikopolidou_store_04.png";
import shopPhoto05 from "../../shared/photos/shops/nikopolidou_store_05.png";
import shopPhoto06 from "../../shared/photos/shops/nikopolidou_store_06.png";
import shopPhoto07 from "../../shared/photos/shops/nikopolidou_store_07.png";
import shopPhoto08 from "../../shared/photos/shops/nikopolidou_store_08.png";
import shopPhoto09 from "../../shared/photos/shops/nikopolidou_store_09.png";
import shopPhoto10 from "../../shared/photos/shops/nikopolidou_store_10.png";
import ShowProductList from "../../shared/components/product-list/showProductList";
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
            <img src={shopPhoto01} alt="Shop" className="shop-image" />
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
              <span className="number-span tag-store">Τηλέφωνο: </span>
              <span className="tag-store">2310 766 269</span>
            </div>
            <div>
              <span className="email-span tag-store">Email: </span>
              <span className="tag-store">nikopolidouNuts@gmail.com</span>
            </div>
            <div>
              <span className="workTime-span tag-store">
                Ώρες λειτουργίας:{" "}
              </span>
              <span className="working-time tag-store">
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
          <div className="product-li-container">
            <ShowProductList />
          </div>
        </div>
        <div>
          {showImages && (
            <div className="created-by-more-button">
              <img src={shopPhoto01} alt="showed" className="shopPhoto" />
              <img src={shopPhoto02} alt="showed" className="shopPhoto" />
              <img src={shopPhoto03} alt="showed" className="shopPhoto" />
              <img src={shopPhoto04} alt="showed" className="shopPhoto" />
              <img src={shopPhoto05} alt="showed" className="shopPhoto" />
              <img src={shopPhoto06} alt="showed" className="shopPhoto" />
              <img src={shopPhoto07} alt="showed" className="shopPhoto" />
              <img src={shopPhoto08} alt="showed" className="shopPhoto" />
              <img src={shopPhoto09} alt="showed" className="shopPhoto" />
              <img src={shopPhoto10} alt="showed" className="shopPhoto" />
              <img src={shopPhoto01} alt="showed" className="shopPhoto" />
              <img src={shopPhoto02} alt="showed" className="shopPhoto" />
              <img src={shopPhoto03} alt="showed" className="shopPhoto" />
              <img src={shopPhoto04} alt="showed" className="shopPhoto" />
              <img src={shopPhoto05} alt="showed" className="shopPhoto" />
            </div>
          )}
        </div>
        <Footer />
      </main>
    </>
  );
}

export default StorePage;
