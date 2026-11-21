import Header from "../../core/header/header";
import Footer from "../../core/footer/footer";
import useAuth from "../../shared/auth-type/useAuth";

function CartPage() {
  const { cart, setCart, cartQuantity, setCartQuantity } = useAuth();

  function DecreaseQuantity() {
    if (cartQuantity.pieces >= 2) {
      setCartQuantity((prev) => ({
        ...prev,
        pieces: prev.pieces - 1,
      }));
    }
  }

  function AddQuantity() {
    if (cartQuantity.pieces <= 29) {
      setCartQuantity((prev) => ({
        ...prev,
        pieces: prev.pieces + 1,
      }));
    }
  }

  function DeleteContainer(name: string) {
    setCart(cart.filter((product) => product.name != name));
  }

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
            <p className="tags ">ΠΟΣΟΤΗΤΑ</p>
            <p className="tags">ΣΥΝ. ΚΟΣΤΟΣ</p>
          </div>
        </div>

        <div className="user-cart-container">
          <div>
            {cart.map((product) => (
              <div
                key={product.name}
                className="cart-products-outcome-container"
              >
                <div className="cart-delete">
                  <button
                    className="cart-delete-button"
                    onClick={() => DeleteContainer(product.name)}
                  >
                    ␡
                  </button>
                </div>
                <div className="cart-products">{product.name}</div>
                <div className="cart-price">
                  {product.price * cartQuantity.pieces} €
                </div>
                <div className="cart-quantity">
                  <button
                    className="manage-cart-quantity"
                    onClick={AddQuantity}
                  >
                    +
                  </button>
                  <p className="cart-product-quantity">{cartQuantity.pieces}</p>
                  <button
                    className="manage-cart-quantity"
                    onClick={DecreaseQuantity}
                  >
                    −
                  </button>
                </div>
              </div>
            ))}
          </div>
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
