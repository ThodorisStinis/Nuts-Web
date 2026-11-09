import Header from "../../core/header/header";
import Footer from "../../core/footer/footer";

function CartPage() {
  function submitOrder() {
    alert("Your order has been placed successfully! Please check your email..");
  }
  return (
    <>
      <Header sectionName="ΚΑΛΑΘΙ ΑΓΟΡΩΝ" />
      <main className="cart-main-container">
        <div className="top-label-container">
          <div className="left-label-container">
            <p className="tags">ΑΦΑΙΡΕΣΗ</p>
            <p className="tags">ΠΡΟΪΟΝΤΑ</p>
          </div>
          <div className="right-label-container">
            <p className="tags">ΠΟΣΟΤΗΤΑ</p>
            <p className="tags">ΣΥΝ. ΚΟΣΤΟΣ</p>
          </div>
        </div>

        <div className="user-cart-container">
          <div>empty cart....</div>
        </div>

        <div className="bottom-label-container">
          <p className="tags">ΥΠΟΣΥΝΟΛΟ:</p>
        </div>

        <div className="cart-button-container line-before">
          <button className="submit-order-button" onClick={submitOrder}>
            Ολοκλήρωση παραγγελίας
          </button>
        </div>
      </main>
      <Footer />
    </>
  );
}

export default CartPage;
