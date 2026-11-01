import bananaChipsNS from "../../../../shared/photos/fruits/no-sugar/banana-chips.jpg";
import cranberryNS from "../../../../shared/photos/fruits/no-sugar/cranberry.jpg";
import prunesPittedNS from "../../../../shared/photos/fruits/no-sugar/damaskina.jpg";
import prunesNS from "../../../../shared/photos/fruits/no-sugar/damaskina.jpg";
import raisinBlNS from "../../../../shared/photos/fruits/no-sugar/stafida-mauri.jpg";
import figsNS from "../../../../shared/photos/fruits/no-sugar/suka.jpg";
import royalDatesNS from "../../../../shared/photos/fruits/no-sugar/vasilikoi-xourmades.jpg";
import rasinBlondeNS from "../../../../shared/photos/fruits/no-sugar/xanthia-stafida.jpg";
import datesNS from "../../../../shared/photos/fruits/no-sugar/xourmades.jpg";
import pineappleCranberry from "../../../../shared/photos/fruits/dry-fruits/ananas-cranberry.jpg";
import pineapple from "../../../../shared/photos/fruits/dry-fruits/ananas.jpg";
import citron from "../../../../shared/photos/fruits/dry-fruits/kitro.jpg";
import mango from "../../../../shared/photos/fruits/dry-fruits/mango.jpg";
import papaya from "../../../../shared/photos/fruits/dry-fruits/papagia.jpg";
import melon from "../../../../shared/photos/fruits/dry-fruits/peponi.jpg";
import tropicalMix from "../../../../shared/photos/fruits/dry-fruits/tropical.jpg";
import ginger from "../../../../shared/photos/fruits/dry-fruits/tzintzer.jpg";
import pineappleOSM from "../../../../shared/photos/fruits/osmotically/ananas-osmwtikos.jpg";
import apricotOSM from "../../../../shared/photos/fruits/osmotically/berikoko-osmwtiko.jpg";
import prunesOSM from "../../../../shared/photos/fruits/osmotically/damaskino-osmwtiko.jpg";
import seaBuckthornOSM from "../../../../shared/photos/fruits/osmotically/ipofaes-osmwtiko.jpg";
import quinceOSM from "../../../../shared/photos/fruits/osmotically/kidwni-osmwtiko.jpg";
import appleOSM from "../../../../shared/photos/fruits/osmotically/milo-osmwtiko.jpg";
import orangeOSM from "../../../../shared/photos/fruits/osmotically/portokali-osmwtiko.jpg";
import peachOSM from "../../../../shared/photos/fruits/osmotically/rodakino-osmwtiko.jpg";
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

function DryFruitsCategory({
  head1 = "Αποξηραμένα Φρούτα Χωρίς Ζάχαρη",
  head2 = "Αποξηραμένα Φρούτα Με Ζάχαρη",
  head3 = "Ωσμωτικά Φρούτα Χωρίς Ζάχαρη",
}: CurrentChoiceProps) {
  const { quantityPrice, setQuantityPrice } = useAuth();
  const [choosenCategory, setChoosenCategory] = useState<ProductObjects[]>([]);

  function dryFruits() {
    return (
      <>
        {head1 !== "" && (
          <button
            className="head-buttons"
            onClick={() =>
              ShowCurrentChoiceInformation(
                setChoosenCategory,
                {
                  image: bananaChipsNS,
                  name: "Μπανάνα Τσίπς",
                  price: 11,
                },
                {
                  image: cranberryNS,
                  name: "Cranberry",
                  price: 9,
                },
                {
                  image: prunesPittedNS,
                  name: "Δαμάσκηνα Χωρίς Πυρήνα",
                  price: 8,
                },
                {
                  image: prunesNS,
                  name: "Δαμάσκηνα",
                  price: 6,
                },
                {
                  image: raisinBlNS,
                  name: "Σταφίδα Μαύρη",
                  price: 4,
                },
                {
                  image: figsNS,
                  name: "Σύκα",
                  price: 12,
                },
                {
                  image: royalDatesNS,
                  name: "Βασιλικοί Χουρμάδες",
                  price: 21,
                },
                {
                  image: rasinBlondeNS,
                  name: "Σταφίδα Ξανθιά",
                  price: 12,
                },
                {
                  image: datesNS,
                  name: "Χουρμάδες",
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
                  image: pineappleCranberry,
                  name: "Ανανάς με Χυμό Cranberry",
                  price: 21,
                },
                {
                  image: pineapple,
                  name: "Ανανάς Αποξηραμένος",
                  price: 23,
                },
                {
                  image: citron,
                  name: "Κίτρο Αποξηραμένο",
                  price: 7,
                },
                {
                  image: mango,
                  name: "Μάνγκο Αποξηραμένο",
                  price: 5,
                },
                {
                  image: papaya,
                  name: "Παπάγια Αποξηραμένη",
                  price: 6,
                },
                {
                  image: melon,
                  name: "Πεπόνι Αποξηραμένο",
                  price: 9,
                },
                {
                  image: tropicalMix,
                  name: "Τροπικό Μιξ",
                  price: 12,
                },
                {
                  image: ginger,
                  name: "Τζίντζερ Αποξηραμένο",
                  price: 11,
                },
              )
            }
          >
            {head2}
          </button>
        )}
        {head3 !== "" && (
          <button
            className="head-buttons"
            onClick={() =>
              ShowCurrentChoiceInformation(
                setChoosenCategory,
                {
                  image: pineappleOSM,
                  name: "Ανανάς Οσμωτικός",
                  price: 21,
                },
                {
                  image: apricotOSM,
                  name: "Βερύκοκο Οσμωτικό",
                  price: 12,
                },
                {
                  image: prunesOSM,
                  name: "Δαμάσκηνο Οσμωτικό",
                  price: 9,
                },
                {
                  image: seaBuckthornOSM,
                  name: "Ιπποφαές Οσμωτικό",
                  price: 6,
                },
                {
                  image: quinceOSM,
                  name: "Κυδώνι Οσμωτικό",
                  price: 14,
                },
                {
                  image: appleOSM,
                  name: "Μήλο Οσμωτικό",
                  price: 12,
                },
                {
                  image: orangeOSM,
                  name: "Πορτοκάλι Οσμωτικό",
                  price: 9,
                },
                {
                  image: peachOSM,
                  name: "Ροδάκινο Οσμωτικό",
                  price: 19,
                },
              )
            }
          >
            {head3}
          </button>
        )}
      </>
    );
  }

  return (
    <>
      <Header sectionName="ΑΠΟΞΗΡΑΜΕΝΑ ΦΡΟΥΤΑ" />
      <div className="header-choices-container">{dryFruits()}</div>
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

export default DryFruitsCategory;
