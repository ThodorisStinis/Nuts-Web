import Header from "../../core/header/header";
import Footer from "../../core/footer/footer";

function NotReadyYet() {
  return (
    <>
      <Header sectionName="" />
      <h1 style={{ fontSize: 50, textAlign: "center" }}>Loading...</h1>
      <Footer />
    </>
  );
}

export default NotReadyYet;
