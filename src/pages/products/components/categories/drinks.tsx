import cocoa from "../../../../shared/photos/drinks/coffee-and-more/cacao.jpg";
import darkCocoa from "../../../../shared/photos/drinks/coffee-and-more/dark-cacao.jpg";
import greekCoffee from "../../../../shared/photos/drinks/coffee-and-more/ellinikos.jpg";
import filterCoffee from "../../../../shared/photos/drinks/coffee-and-more/filtrou.jpg";
import ktimaAlfaLeukoa from "../../../../shared/photos/drinks/alcohol/ktima-alfa-leuko.jpg";
import ntamaKoupa from "../../../../shared/photos/drinks/alcohol/ntama-koupa.jpg";
import paragkaKokkino from "../../../../shared/photos/drinks/alcohol/paragka-kokkino.jpg";
import rigaKoupa from "../../../../shared/photos/drinks/alcohol/riga-koupa.jpg";
import vivliaXwraRoze from "../../../../shared/photos/drinks/alcohol/vivlia-xwra-roze.jpg";
import Header from "../../../../core/header/header";
import Footer from "../../../../core/footer/footer";
import { useState } from "react";
import type {
  CurrentChoiceProps,
  ProductObjects,
} from "../../../../shared/auth-type/core-types.tsx";
import useAuth from "../../../../shared/auth-type/useAuth.tsx";
import {
  ShowCurrentChoiceInformation,
  CartButtonsManager,
  CalculatePrice,
} from "./general.tsx";
import { ShowPriceByChoice } from "./general.tsx";

function DrinksCategory({
  head1 = "Καφές",
  head2 = "Ποτά",
}: CurrentChoiceProps) {
  const { quantityPrice, setQuantityPrice } = useAuth();
  const [choosenCategory, setChoosenCategory] = useState<ProductObjects[]>([]);

  function drinks() {
    return (
      <>
        {head1 !== "" && (
          <button
            className="head-buttons"
            onClick={() =>
              ShowCurrentChoiceInformation(
                setChoosenCategory,
                {
                  image: cocoa,
                  name: "Κακάο ΙΟΝ",
                  price: 11,
                },
                {
                  image: darkCocoa,
                  name: "Σκούρο Κακάο ΙΟΝ",
                  price: 29,
                },
                {
                  image: greekCoffee,
                  name: "Ελληνικός καφές χύμα",
                  price: 16,
                },
                {
                  image: filterCoffee,
                  name: "Καφές Φίλτρου Decaf",
                  price: 9,
                },
              )
            }
          >
            {head1}
          </button>
        )}
        {head2 !== "" && (
          <button
            className="head-buttons"
            onClick={() =>
              ShowCurrentChoiceInformation(
                setChoosenCategory,
                {
                  image: ktimaAlfaLeukoa,
                  name: "Κτήμα Άλφα Λευκό",
                  price: 24,
                },
                {
                  image: ntamaKoupa,
                  name: "Ντάμα Κούπα",
                  price: 12,
                },
                {
                  image: paragkaKokkino,
                  name: "Παράγκα Κόκκινο",
                  price: 11,
                },
                {
                  image: rigaKoupa,
                  name: "Ρήγα Κούπα",
                  price: 13,
                },
                {
                  image: vivliaXwraRoze,
                  name: "Βιβλία Χώρα Ροζέ",
                  price: 9,
                },
              )
            }
          >
            {head2}
          </button>
        )}
      </>
    );
  }

  return (
    <>
      <Header sectionName="ΡΟΦΗΜΑΤΑ" />
      <div className="header-choices-container">{drinks()}</div>
      {<ShowPriceByChoice />}
      <div className="sub-category-products-container">
        {choosenCategory.map((subCategory, coordinates) => (
          <div key={coordinates} className="sub-category-container">
            <img src={subCategory.image} alt="picture..." />
            <p className="product-label">{subCategory.name}</p>
            <div className="product-starter-price-label">
              <p>Τιμή:</p>
              <p>{subCategory.price}</p>
              <p>€/kg</p>
            </div>
            <p className="tag-price">
              {quantityPrice[subCategory.name] ?? subCategory.price.toFixed(2)}
            </p>
            <select
              className="select-measurement"
              onChange={(e) =>
                CalculatePrice(
                  subCategory.name,
                  Number(e.target.value),
                  subCategory.price,
                  setQuantityPrice,
                )
              }
            >
              <option value={150}>150 gr</option>
              <option value={250}>250 gr</option>
              <option value={500}>500 gr</option>
              <option value={1000}>1000 gr</option>
            </select>
            <CartButtonsManager />
          </div>
        ))}
      </div>
      <Footer />
    </>
  );
}

export default DrinksCategory;
