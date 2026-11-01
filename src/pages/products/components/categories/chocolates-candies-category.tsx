import karioka from "../../../../shared/photos/chocolates-candies/handMake-choco/karioka.jpg";
import martsipanOrange from "../../../../shared/photos/chocolates-candies/handMake-choco/martsipan-portokali.jpg";
import monako from "../../../../shared/photos/chocolates-candies/handMake-choco/monako.jpg";
import mpola from "../../../../shared/photos/chocolates-candies/handMake-choco/mpola.jpg";
import potonta from "../../../../shared/photos/chocolates-candies/handMake-choco/potonta.jpg";
import almondCinnamon from "../../../../shared/photos/chocolates-candies/special-choco/amigdalo-kanela.jpg";
import cranberryWhiteChoco from "../../../../shared/photos/chocolates-candies/special-choco/cranberry-leuki.jpg";
import strawberryWhiteChoco from "../../../../shared/photos/chocolates-candies/special-choco/fraoula-leuki.jpg";
import nutsPekan from "../../../../shared/photos/chocolates-candies/special-choco/karidi-pekan.jpg";
import Footer from "../../../../core/footer/footer";
import Header from "../../../../core/header/header";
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

function ChocolatesCandiesCategory({
  head1 = "Χεριοποίητες Σοκολάτες",
  head2 = "Special Choco",
}: CurrentChoiceProps) {
  const { quantityPrice, setQuantityPrice } = useAuth();
  const [choosenCategory, setChoosenCategory] = useState<ProductObjects[]>([]);

  function chocolatesAndCandies() {
    return (
      <>
        {head1 !== "" && (
          <button
            className="head-buttons"
            onClick={() =>
              ShowCurrentChoiceInformation(
                setChoosenCategory,
                {
                  image: karioka,
                  name: "Καριοκάκι",
                  price: 10,
                },
                {
                  image: martsipanOrange,
                  name: "Μαρτσιπάν Πορτοκάλι",
                  price: 13,
                },
                {
                  image: monako,
                  name: "Monako",
                  price: 11,
                },
                {
                  image: mpola,
                  name: "Μπόλα",
                  price: 16,
                },
                {
                  image: potonta,
                  name: "Potonta",
                  price: 20,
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
                  image: almondCinnamon,
                  name: "Αμύγδαλο με Κανέλα & Σοκολάτα",
                  price: 17,
                },
                {
                  image: cranberryWhiteChoco,
                  name: "Creanberries με Γιαούρτι & Λευκή Σοκολάτα",
                  price: 12,
                },
                {
                  image: strawberryWhiteChoco,
                  name: "Φράουλα με Γιαούρτι & Λευκή Σοκολάτα",
                  price: 14,
                },
                {
                  image: nutsPekan,
                  name: "Καρύδια Πεκάν με Κακάο & Σοκολάτα Υγείας",
                  price: 10,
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
      <Header sectionName="ΣΟΚΟΛΑΤΕΣ ΖΑΧΑΡΩΔΗ" />
      <div className="header-choices-container">{chocolatesAndCandies()}</div>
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

export default ChocolatesCandiesCategory;
