import Header from "../../core/header/header";
import Footer from "../../core/footer/footer";
import ShowProductList from "../../shared/components/product-list/showProductList";

function DeliveryMethodsPage() {
  return (
    <>
      <Header sectionName="Τρόποι Αποστολής" />
      <main className="delivery-methods-main-container">
        <div className="content-container">
          <p>
            <span className="content-container-header">
              Υπάρχουν οι ακόλουθοι τρόποι αποστολής και παραλαβής των προϊόντων
              μας:
            </span>
            <br />
            ➡ Τα προιόντα αποστέλλονται μέσω εταιρείας Courier στην πόρτα σας.
            <br />
            ➡ Click & Collect παραλαβή από το κατάστημα μας.
            <br />➡ Η παραγγελία σας επιβεβαιώνεται εντός 1-2 εργάσιμων ημερών
            ανάλογα με την ώρα και την ημέρα υποβολής της παραγγελίας.
            <h3>Τράπεζα Πειραιως</h3>
            Αρ. Λογ:5218111846867 <br />
            ΙΒΑΝ: GR7801722180005218111846867 <br />
            Δικαιούχος: Ξανθόπουλος Δημήτριος
          </p>
        </div>
        <div className="product-list-container">
          <ShowProductList />
        </div>
      </main>
      <Footer />
    </>
  );
}

export default DeliveryMethodsPage;
