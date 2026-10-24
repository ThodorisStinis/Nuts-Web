import Header from "../../core/header/header";
import Footer from "../../core/footer/footer";
import homePhoto from "../../shared/photos/shops/starter-icon.png";

function HomePage() {
  return (
    <>
      <Header sectionName="ΑΡΧΙΚΗ" />
      <div className="photo-container">
        <button className="left-button">⬅️</button>
        <div className="">
          <img src={homePhoto} alt="Home Page Photo" className="homePhoto" />
        </div>
        <button className="right-button">➡️</button>
      </div>
      <Footer />
    </>
  );
}

export default HomePage;
