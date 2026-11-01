import Header from "../../core/header/header";
import Footer from "../../core/footer/footer";
import ShowProductList from "../../shared/components/product-list/showProductList";

function PaymentMethodsPage() {
  return (
    <>
      <Header sectionName="Τρόποι Πληρωμής" />
      <main className="payment-methods-main">
        <div className="payment-methods-content-container">
          <h4>
            Στο συγκεκριμένο ηλεκτρονικό κατάστημα η πληρωμή γίνεται με τον
            ακόλουθο τρόπο:
          </h4>
          με κατάθεση μετρητών είτε μέσω e-Banking είτε με φυσική παρουσία στους
          ακόλουθους τραπεζικούς λογαριασμούς.
          <p>
            Τράπεζα Πειραιώς <br />
            Αριθμός Λογαριασμού: 5218111846867 <br />
            IBAN: GR7801722180005218111846867 <br />
            Δικαιούχος: Ξανθόπουλος Δημήτριος
          </p>
          <p>
            ➡ μέσω χρήσης χρεωστικής/πιστωτικής κάρτας. Το ηλεκτρονικό μας
            κατάστημα χρησιμοποιεί το ασφαλές σύστημα πληρωμών της Τράπεζα
            Πειραιώς.
          </p>
          <p>
            ➡ με αντικαταβολή. Πληρωμή στον courier που θα σας παραδώσει την
            παραγγελία σας.
          </p>
          <p>
            ➡ με μετρητά ή πιστωτική/χρεωστική κάρτα με φυσική παρουσία στο
            κατάστημα, εφόσον επιλέξετε κατά τη διαδικασία αγοράς την υπηρεσία
            "Παραλαβή από το Κατάστημα".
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

export default PaymentMethodsPage;
