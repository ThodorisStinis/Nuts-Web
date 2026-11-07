import Header from "../../core/header/header";
import Footer from "../../core/footer/footer";
import storePhotoOne from "../../shared/photos/shops/nikopolidou_store_02.png";
import storePhotoTwo from "../../shared/photos/shops/nikopolidou_store_03.png";
import storePhotoThree from "../../shared/photos/shops/nikopolidou_store_04.png";
import { useState } from "react";

type typeShopImages = {
  name: string;
  src: string;
}[];

const shopImages: typeShopImages = [
  {
    name: "photo-one",
    src: storePhotoOne,
  },
  { name: "photo-two", src: storePhotoTwo },
  { name: "photo-three", src: storePhotoThree },
];

function HomePage() {
  const [currentImg, setCurrentImg] = useState(shopImages[1].src);
  const [changeImgRow, setChangeImgRow] = useState<number>(1);

  function HomeImages() {
    if (changeImgRow === 1) {
      setCurrentImg(shopImages[0].src);
      setChangeImgRow(2);
    } else if (changeImgRow === 2) {
      setCurrentImg(shopImages[1].src);
      setChangeImgRow(3);
    } else if (changeImgRow === 3) {
      setCurrentImg(shopImages[2].src);
      setChangeImgRow(1);
    }
  }

  return (
    <>
      <Header sectionName="ΑΡΧΙΚΗ" />
      <div className="photo-container">
        <button className="left-button navigate-buttons" onClick={HomeImages}>
          ˂
        </button>
        <div className="">
          <img src={currentImg} alt="hello" className="homePhoto" />
        </div>
        <button className="right-button navigate-buttons" onClick={HomeImages}>
          ˃
        </button>
      </div>
      <Footer />
    </>
  );
}
export default HomePage;
