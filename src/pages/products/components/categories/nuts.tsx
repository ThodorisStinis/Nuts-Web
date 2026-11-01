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
import { useState } from "react";
import Header from "../../../../core/header/header.tsx";
import Footer from "../../../../core/footer/footer.tsx";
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

function NutsCategory({
  head1 = "Ωμοί Ξηροί Καρποί",
  head2 = "Ψημένοι Ξηροί Καρποί",
  head3 = "Καραμελωμένοι Ξηροί Καρποί",
  head4 = "Μιξ Ξηρών Καρπών",
}: CurrentChoiceProps) {
  const { quantityPrice, setQuantityPrice } = useAuth();
  const [choosenCategory, setChoosenCategory] = useState<ProductObjects[]>([]);

  function nuts() {
    return (
      <>
        {head1 !== "" && (
          <button
            className="head-buttons"
            onClick={() =>
              ShowCurrentChoiceInformation(
                setChoosenCategory,
                {
                  image: shelledBLSunFlowerSeeds,
                  name: "Ηλιόσπορος Ψίχα",
                  price: 19,
                },
                {
                  image: rawBLSunFlowerSeeds,
                  name: "Ηλιόσπορος Ωμός",
                  price: 11,
                },
                {
                  image: rawPistachios,
                  name: "Φυστίκι Ωμό Σερρών",
                  price: 13,
                },
                {
                  image: whiteChikpeas,
                  name: "Στραγάλι Λευκό",
                  price: 7,
                },
                {
                  image: shelledPumpkinSeeds,
                  name: "Κολοκυθόσπορος Ψίχα",
                  price: 6,
                },
                {
                  image: nutsShell,
                  name: "Καρύδι Κέλυφος",
                  price: 10,
                },
                {
                  image: rawPumpkinSeeds,
                  name: "Κολοκυθόσπορος Ωμός",
                  price: 21,
                },
                {
                  image: almondShell,
                  name: "Αμύγδαλα Κέλυφος",
                  price: 5,
                },
                {
                  image: importedAlmond,
                  name: "Καρύδι Εισαγωγής",
                  price: 11,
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
                  image: pistachios,
                  name: "Φυστίκι Πίνατς Αλμυρό",
                  price: 7,
                },
                {
                  image: pistachios,
                  name: "Φυστίκι Πίνατς Ανάλατο",
                  price: 10,
                },
                {
                  image: pistachiosShell,
                  name: "Φυστίκι με Κέλυφος Ανάλατο",
                  price: 4,
                },
                {
                  image: pistachiosShell,
                  name: "Φυστίκι με Κέλυφος Αλμυρό",
                  price: 6,
                },
                {
                  image: blackPistachios,
                  name: "Φυστίκι Αράπικο Αλμυρό",
                  price: 10,
                },
                {
                  image: blackPistachios,
                  name: "Φυστίκι Αράπικο Ανάλατο",
                  price: 12,
                },
                {
                  image: roastedBLSunflowerSeeds,
                  name: "Ηλιόσπορος Ψημένος Αλμυρός",
                  price: 14,
                },
                {
                  image: roastedBLSunflowerSeeds,
                  name: "Ηλιόσπορος Ψημένος Ανάλατος",
                  price: 11,
                },
                {
                  image: cornNats,
                  name: "Corn-Nats",
                  price: 10,
                },
                {
                  image: roastedPumpkinSeeds,
                  name: "Κολοκυθόσπορος Ψημένος Αλμυρός",
                  price: 6,
                },
                {
                  image: roastedPumpkinSeeds,
                  name: "Κολοκυθόσπορος Ψημένος Ανάλατος",
                  price: 9,
                },
                {
                  image: roastedChickpeas,
                  name: "Στραγάλι Αλυμρό",
                  price: 19,
                },
                {
                  image: roastedChickpeas,
                  name: "Στραγάλι Ανάλατο",
                  price: 10,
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
                  image: carAlmondBlackberry,
                  name: "Καραμελωμένο Αμύγδαλο με Βατόμουρο",
                  price: 10,
                },
                {
                  image: carAlmondSecame,
                  name: "Καραμελωμένο Αμύγδαλο με Σουσάμι",
                  price: 9,
                },
                {
                  image: carPistachiosStrawberry,
                  name: "Καραμελωμένο Φυστίκι με Φράουλα",
                  price: 8,
                },
                {
                  image: carPistachiosSecame,
                  name: "Καραμελωμένο Φυστίκι με Σουσάμι",
                  price: 6,
                },
                {
                  image: carCassiusSalted,
                  name: "Καραμελωμένο Κάσιους με Αλάτι",
                  price: 5,
                },
                {
                  image: carCassiusVanilla,
                  name: "Καραμελωμένο Κάσιους με Βανίλια",
                  price: 12,
                },
                {
                  image: carPopCorn,
                  name: "Καραμελωμένο Pop Corn",
                  price: 10,
                },
              )
            }
          >
            {head3}
          </button>
        )}
        {head4 !== "" && (
          <button
            className="head-buttons"
            onClick={() =>
              ShowCurrentChoiceInformation(
                setChoosenCategory,
                {
                  image: branFlakesFruits,
                  name: "Bran Flakes με φρούτα",
                  price: 12,
                },
                {
                  image: berryCocktail,
                  name: "Κοκτέιλ Μούρων",
                  price: 8,
                },
                {
                  image: fitnessMix,
                  name: "Μιξ Αθλητή",
                  price: 22,
                },
                {
                  image: energyMix,
                  name: "Μιξ Ενέργειας",
                  price: 6,
                },
                {
                  image: dryFruitMix,
                  name: "Μιξ Αποξηραμένων Φρούτων",
                  price: 12,
                },
                {
                  image: rawNutsMix,
                  name: "Μιξ Ωμών Ξηρών Καρπών",
                  price: 10,
                },
                {
                  image: noSugarMix,
                  name: "Μιξ Χωρίς Ζάχαρη",
                  price: 14,
                },
                {
                  image: muesliWithSuperfoods,
                  name: "Μούσλι με Superfoods",
                  price: 16,
                },
                {
                  image: spicyCocktail,
                  name: "Καυτερό Μιξ",
                  price: 12,
                },
                {
                  image: summerMix,
                  name: "Καλοκαιρινό Μιξ",
                  price: 10,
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

  return (
    <>
      <Header sectionName="Ξηροί Καρποί" />
      <div className="header-choices-container">{nuts()}</div>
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

export default NutsCategory;
