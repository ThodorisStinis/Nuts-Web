import type { Dispatch, SetStateAction } from "react";
import { useState } from "react";
import Header from "../../../../core/header/header.tsx";
import Footer from "../../../../core/footer/footer.tsx";
import almondShell from "../../../../shared/photos/nuts/uncooked-nuts/amigdalo-me-kelifos.jpg";
import rawPistachios from "../../../../shared/photos/nuts/uncooked-nuts/fistiki-wmo.jpg";
import rawBLSunFlowerSeeds from "../../../../shared/photos/nuts/uncooked-nuts/iliosporos-omws.jpg";
import shelledBLSunFlowerSeeds from "../../../../shared/photos/nuts/uncooked-nuts/iliosporos-psixa.jpg";
import importedAlmond from "../../../../shared/photos/nuts/uncooked-nuts/karidia-eisagwgis.jpg";
import nutsShell from "../../../../shared/photos/nuts/uncooked-nuts/karidia-me-kelifos.jpg";
import rawPumpkinSeeds from "../../../../shared/photos/nuts/uncooked-nuts/kolokithosporos-omws.jpg";
import shelledPumpkinSeeds from "../../../../shared/photos/nuts/uncooked-nuts/kolokithosporos-psixa.jpg";
import whiteChikpeas from "../../../../shared/photos/nuts/uncooked-nuts/stragali-leuko.jpg";
import pistachios from "../../../../shared/photos/nuts/coocked-nuts/fistiki-pinats.jpg";
import pistachiosShell from "../../../../shared/photos/nuts/coocked-nuts/fistikia-kelifos.jpg";
import blackPistachios from "../../../../shared/photos/nuts/coocked-nuts/fustiki-arapiko.jpg";
import roastedBLSunflowerSeeds from "../../../../shared/photos/nuts/coocked-nuts/iliosporos-psimenos.jpg";
import cornNats from "../../../../shared/photos/nuts/coocked-nuts/kalampoki.jpg";
import roastedPumpkinSeeds from "../../../../shared/photos/nuts/coocked-nuts/kolokithosporos-psimenos.jpg";
import roastedChickpeas from "../../../../shared/photos/nuts/coocked-nuts/stragalia-malaka.jpg";
import carAlmondBlackberry from "../../../../shared/photos/nuts/nuts-caramel/amigdalo-karam-batomouro.jpg";
import carAlmondSecame from "../../../../shared/photos/nuts/nuts-caramel/amigdalo-karam-sousami.jpg";
import carPistachiosStrawberry from "../../../../shared/photos/nuts/nuts-caramel/fistiki-karam-fraoula.jpg";
import carPistachiosSecame from "../../../../shared/photos/nuts/nuts-caramel/fistiki-karam-sousami.jpg";
import carCassiusSalted from "../../../../shared/photos/nuts/nuts-caramel/kasious-alm-karamela.jpg";
import carCassiusVanilla from "../../../../shared/photos/nuts/nuts-caramel/kasious-karam-vanilia.jpg";
import carPopCorn from "../../../../shared/photos/nuts/nuts-caramel/popcorn-karamelomeno.jpg";
import branFlakesFruits from "../../../../shared/photos/nuts/mix-nuts/mix-karpoi/branflakes-me-frouta.jpg";
import berryCocktail from "../../../../shared/photos/nuts/mix-nuts/mix-karpoi/cocktail-mourwn.jpg";
import fitnessMix from "../../../../shared/photos/nuts/mix-nuts/mix-karpoi/mix-athliti.jpg";
import energyMix from "../../../../shared/photos/nuts/mix-nuts/mix-karpoi/mix-energy.jpg";
import dryFruitMix from "../../../../shared/photos/nuts/mix-nuts/mix-karpoi/mix-frouta-apoksiramena.jpg";
import rawNutsMix from "../../../../shared/photos/nuts/mix-nuts/mix-karpoi/mix-wmwn-ksirwn-karpwn.jpg";
import noSugarMix from "../../../../shared/photos/nuts/mix-nuts/mix-karpoi/mix-xwris-zaxari.jpg";
import muesliWithSuperfoods from "../../../../shared/photos/nuts/mix-nuts/mix-karpoi/musli-me-superfoods.jpg";
import spicyCocktail from "../../../../shared/photos/nuts/mix-nuts/mix-karpoi/pikantiko-cocktail.jpg";
import summerMix from "../../../../shared/photos/nuts/mix-nuts/mix-karpoi/summer-mix.jpg";
import type {
  CurrentChoiceProps,
  ProductObjects,
} from "../../../../shared/auth-type/core-types.tsx";

function NutsCategory({
  head1 = "Ωμοί Ξηροί Καρποί",
  head2 = "Ψημένοι Ξηροί Καρποί",
  head3 = "Καραμελωμένοι Ξηροί Καρποί",
  head4 = "Μιξ Ξηρών Καρπών",
}: CurrentChoiceProps) {
  const [choosenCategory, setChoosenCategory] = useState<ProductObjects[]>([]);
  const [quantity, setQuantity] = useState(1);

  function nutsCategory() {
    return (
      <>
        {head1 !== "" && (
          <button
            onClick={() =>
              ShowCurrentChoiceInformation(
                setChoosenCategory,
                {
                  image: shelledBLSunFlowerSeeds,
                  name: "Ηλιόσπορος Ψίχα",
                },
                {
                  image: rawBLSunFlowerSeeds,
                  name: "Ηλιόσπορος Ωμός",
                },
                {
                  image: rawPistachios,
                  name: "Φυστίκι Ωμό Σερρών",
                },
                {
                  image: whiteChikpeas,
                  name: "Στραγάλι Λευκό",
                },
                {
                  image: shelledPumpkinSeeds,
                  name: "Κολοκυθόσπορος Ψίχα",
                },
                {
                  image: nutsShell,
                  name: "Καρύδι Κέλυφος",
                },
                {
                  image: rawPumpkinSeeds,
                  name: "Κολοκυθόσπορος Ωμός",
                },
                {
                  image: almondShell,
                  name: "Αμύγδαλα Κέλυφος",
                },
                {
                  image: importedAlmond,
                  name: "Καρύδι Εισαγωγής",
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
                  image: pistachios,
                  name: "Φυστίκι Πίνατς Αλμυρό",
                },
                {
                  image: pistachios,
                  name: "Φυστίκι Πίνατς Ανάλατο",
                },
                {
                  image: pistachiosShell,
                  name: "Φυστίκι με Κέλυφος Ανάλατο",
                },
                {
                  image: pistachiosShell,
                  name: "Φυστίκι με Κέλυφος Αλμυρό",
                },
                {
                  image: blackPistachios,
                  name: "Φυστίκι Αράπικο Αλμυρό",
                },
                {
                  image: blackPistachios,
                  name: "Φυστίκι Αράπικο Ανάλατο",
                },
                {
                  image: roastedBLSunflowerSeeds,
                  name: "Ηλιόσπορος Ψημένος Αλμυρός",
                },
                {
                  image: roastedBLSunflowerSeeds,
                  name: "Ηλιόσπορος Ψημένος Ανάλατος",
                },
                {
                  image: cornNats,
                  name: "Corn-Nats",
                },
                {
                  image: roastedPumpkinSeeds,
                  name: "Κολοκυθόσπορος Ψημένος Αλμυρός",
                },
                {
                  image: roastedPumpkinSeeds,
                  name: "Κολοκυθόσπορος Ψημένος Ανάλατος",
                },
                {
                  image: roastedChickpeas,
                  name: "Στραγάλι Αλυμρό",
                },
                {
                  image: roastedChickpeas,
                  name: "Στραγάλι Ανάλατο",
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
                  image: carAlmondBlackberry,
                  name: "Καραμελωμένο Αμύγδαλο με Βατόμουρο",
                },
                {
                  image: carAlmondSecame,
                  name: "Καραμελωμένο Αμύγδαλο με Σουσάμι",
                },
                {
                  image: carPistachiosStrawberry,
                  name: "Καραμελωμένο Φυστίκι με Φράουλα",
                },
                {
                  image: carPistachiosSecame,
                  name: "Καραμελωμένο Φυστίκι με Σουσάμι",
                },
                {
                  image: carCassiusSalted,
                  name: "Καραμελωμένο Κάσιους με Αλάτι",
                },
                {
                  image: carCassiusVanilla,
                  name: "Καραμελωμένο Κάσιους με Βανίλια",
                },
                {
                  image: carPopCorn,
                  name: "Καραμελωμένο Pop Corn",
                },
              )
            }
          >
            {head3}
          </button>
        )}
        {head4 !== "" && (
          <button
            onClick={() =>
              ShowCurrentChoiceInformation(
                setChoosenCategory,
                {
                  image: branFlakesFruits,
                  name: "Bran Flakes με φρούτα",
                },
                {
                  image: berryCocktail,
                  name: "Κοκτέιλ Μούρων",
                },
                {
                  image: fitnessMix,
                  name: "Μιξ Αθλητή",
                },
                {
                  image: energyMix,
                  name: "Μιξ Ενέργειας",
                },
                {
                  image: dryFruitMix,
                  name: "Μιξ Αποξηραμένων Φρούτων",
                },
                {
                  image: rawNutsMix,
                  name: "Μιξ Ωμών Ξηρών Καρπών",
                },
                {
                  image: noSugarMix,
                  name: "Μιξ Χωρίς Ζάχαρη",
                },
                {
                  image: muesliWithSuperfoods,
                  name: "Μούσλι με Superfoods",
                },
                {
                  image: spicyCocktail,
                  name: "Καυτερό Μιξ",
                },
                {
                  image: summerMix,
                  name: "Καλοκαιρινό Μιξ",
                },
              )
            }
          >
            {head4}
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
      <Header sectionName="Ξηροί Καρποί" />
      <div className="header-choices-container">{nutsCategory()}</div>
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

export default NutsCategory;
