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
import type { Dispatch, SetStateAction } from "react";
import { useState } from "react";
import type {
  CurrentChoiceProps,
  ProductObjects,
} from "../../../../shared/auth-type/core-types.tsx";

function DryFruitsCategory({
  head1 = "Αποξηραμένα Φρούτα Χωρίς Ζάχαρη",
  head2 = "Αποξηραμένα Φρούτα Με Ζάχαρη",
  head3 = "Ωσμωτικά Φρούτα Χωρίς Ζάχαρη",
}: CurrentChoiceProps) {
  const [choosenCategory, setChoosenCategory] = useState<ProductObjects[]>([]);
  const [quantity, setQuantity] = useState(1);

  function dryFruits() {
    return (
      <>
        {head1 !== "" && (
          <button
            onClick={() =>
              ShowCurrentChoiceInformation(
                setChoosenCategory,
                {
                  image: bananaChipsNS,
                  name: "Μπανάνα Τσίπς",
                },
                {
                  image: cranberryNS,
                  name: "Cranberry",
                },
                {
                  image: prunesPittedNS,
                  name: "Δαμάσκηνα Χωρίς Πυρήνα",
                },
                {
                  image: prunesNS,
                  name: "Δαμάσκηνα",
                },
                {
                  image: raisinBlNS,
                  name: "Σταφίδα Μαύρη",
                },
                {
                  image: figsNS,
                  name: "Σύκα",
                },
                {
                  image: royalDatesNS,
                  name: "Βασιλικοί Χουρμάδες",
                },
                {
                  image: rasinBlondeNS,
                  name: "Σταφίδα Ξανθιά",
                },
                {
                  image: datesNS,
                  name: "Χουρμάδες",
                },
              )
            }
          >
            {head1}
          </button>
        )}
        {head2 !== "" && (
          <button
            onClick={() =>
              ShowCurrentChoiceInformation(
                setChoosenCategory,
                {
                  image: pineappleCranberry,
                  name: "Ανανάς με Χυμό Cranberry",
                },
                {
                  image: pineapple,
                  name: "Ανανάς Αποξηραμένος",
                },
                {
                  image: citron,
                  name: "Κίτρο Αποξηραμένο",
                },
                {
                  image: mango,
                  name: "Μάνγκο Αποξηραμένο",
                },
                {
                  image: papaya,
                  name: "Παπάγια Αποξηραμένη",
                },
                {
                  image: melon,
                  name: "Πεπόνι Αποξηραμένο",
                },
                {
                  image: tropicalMix,
                  name: "Τροπικό Μιξ",
                },
                {
                  image: ginger,
                  name: "Τζίντζερ Αποξηραμένο",
                },
              )
            }
          >
            {head2}
          </button>
        )}
        {head3 !== "" && (
          <button
            onClick={() =>
              ShowCurrentChoiceInformation(
                setChoosenCategory,
                {
                  image: pineappleOSM,
                  name: "Ανανάς Οσμωτικός",
                },
                {
                  image: apricotOSM,
                  name: "Βερύκοκο Οσμωτικό",
                },
                {
                  image: prunesOSM,
                  name: "Δαμάσκηνο Οσμωτικό",
                },
                {
                  image: seaBuckthornOSM,
                  name: "Ιπποφαές Οσμωτικό",
                },
                {
                  image: quinceOSM,
                  name: "Κυδώνι Οσμωτικό",
                },
                {
                  image: appleOSM,
                  name: "Μήλο Οσμωτικό",
                },
                {
                  image: orangeOSM,
                  name: "Πορτοκάλι Οσμωτικό",
                },
                {
                  image: peachOSM,
                  name: "Ροδάκινο Οσμωτικό",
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

  function ShowCurrentChoiceInformation(
    setChoosenCategory: Dispatch<SetStateAction<ProductObjects[]>>,
    ...products: ProductObjects[]
  ) {
    setChoosenCategory([...products]);
  }

  function addQuantity() {
    setQuantity((prev) => prev + 1);
  }

  function decreaseQuantity() {
    if (quantity >= 2) {
      setQuantity((prev) => prev - 1);
    }
  }

  return (
    <>
      <Header sectionName="ΑΠΟΞΗΡΑΜΕΝΑ ΦΡΟΥΤΑ" />
      <div className="header-choices-container">{dryFruits()}</div>
      <div className="sort-by-container">
        <select>
          <option value="high">Τιμή: Χαμηλή</option>
          <option value="low">Τιμή: Υψηλή</option>
          <option value="old">Απο: Παλαιότερα</option>
          <option value="new">Απο: Νεότερα</option>
        </select>
      </div>
      <div className="sub-category-products-container">
        {choosenCategory.map((subCategory, coordinates) => (
          <div key={coordinates} className="sub-category-container">
            <img src={subCategory.image} alt="picture..." />
            <p className="product-label">{subCategory.name}</p>
            <p className="product-starter-price-label">Τιμή Κιλού: 4,7€/kg </p>
            <p className="tag-price">price: Current</p>
            <select className="select-measurement">
              <option value="150">150 gr</option>
              <option value="250">250 gr</option>
              <option value="500">500 gr</option>
              <option value="1000">1000 gr</option>
            </select>
            <div className="manage-product-buttons">
              <div className="quantity-container">
                <button className="quantity-button" onClick={decreaseQuantity}>
                  -
                </button>
                <p className="quantity-outcome-paragraph">{quantity}</p>
                <button className="quantity-button" onClick={addQuantity}>
                  +
                </button>
              </div>
              <div>
                <button className="add-cart-button">🧺</button>
              </div>
            </div>
          </div>
        ))}
      </div>
      <Footer />
    </>
  );
}

export default DryFruitsCategory;
