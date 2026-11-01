import Header from "../../core/header/header";
import Footer from "../../core/footer/footer";
import ShowProductList from "../../shared/components/product-list/showProductList";
import { useState } from "react";

function CommonQuestionsPage() {
  const [showPayemntProcess, setShowPayemntProcess] = useState("");
  const [showMethodePaymentProcess, setShowMethodePaymentProcess] =
    useState("");
  const [showPhoneOrderProcess, setShowPhoneOrderProcess] = useState("");
  const [showOnlineOrderProcess, setShowOnlineOrderProcess] = useState("");

  const [state, setState] = useState(true);

  function AboutPayments() {
    const content =
      " Μπορείτε να πληρώσετε και με αντικαταβολή.Το κόστος αντικαταβολής είναι 2€.";

    if (state) {
      setShowPayemntProcess(content);
      setState(false);
    } else {
      setShowPayemntProcess("");
      setState(true);
    }
  }

  function AboutMethodesPayment() {
    const content = `Μπορείτε να πληρώσετε με τη χρεωστική ή πιστωτική σας κάρτα. Μέσω χρήσης χρεωστικής/πιστωτικής 
    κάρτας το ηλεκτρονικό μας κατάστημα χρησιμοποιεί το ασφαλές σύστημα πληρωμών e-POS Paycenter της Τράπεζας 
    Πειραιώς.
    Μπορείτε να πληρώσετε με τραπεζική κατάθεση είτε μέσω φυσικής παρουσίας σε κατάστημα είτε μέσω e-banking.
    Προχωρήστε σε τραπεζική μεταφορά στον παρακάτω λογαριασμό με αιτιολογία το Όνομα και το Επώνυμο που 
    δηλώσατε στα στοιχεία αποστολής προϊόντων:
    Τράπεζα Πειραιώς
    Αριθμός Λογαριασμού: 5218111846867 
    IBAN: GR7801722180005218111846867
    Δικαιούχος: Ξανθόπουλος Δημήτριος`;

    if (state) {
      setShowMethodePaymentProcess(content);
      setState(false);
    } else {
      setShowMethodePaymentProcess("");
      setState(true);
    }
  }

  function AboutPhoneOrders() {
    const content = `Μπορείτε να κάνετε τηλεφωνική παραγγελία καλώντας στo τηλέφωνo (+30) 231 4014287`;

    if (state) {
      setShowPhoneOrderProcess(content);
      setState(false);
    } else {
      setShowPhoneOrderProcess("");
      setState(true);
    }
  }

  function AboutOnlineOrders() {
    const content = `Τα βήματα για να παραγματοποιήσετε μια ηλεκτρονική παραγγελία είναι τα εξής:
                      Επιλέγετε τα προιόντα που επιθυμείτε, και τα βάζετε στο καλάθι σας.
                      Στο καλάθι πατάτε το κουμπί «Ολοκλήρωση Παραγγελίας».
                      Συμπληρώνετε τα στοιχεία αποστολής και τα στοιχεία χρέωσης.
                      Στην ενότητα "Υπολογισμός εξόδων αποστολής" εμφανίζονται οι διαθέσοι τρόποι αποστολής της παραγγελίας σας. Κάντε μία επιλογή.
                      Επιλέγετε τον τρόπο πληρωμής και πατάτε στο κουμπί «Επισκόπηση παραγγελίας» όπου θα δείτε την σύνοψη της παραγγελίας σας.
                      Αφού βεβαιωθείτε ότι όλα τα στοιχεία είναι σωστά πατάτε στο κουμπί «Υποβολή Παραγγελίας»
                      Με την επιτυχή ολοκλήρωση θα λάβετε email με τις λεπτρομέρειες της παραγγελίας σας.`;

    if (state) {
      setShowOnlineOrderProcess(content);
      setState(false);
    } else {
      setShowOnlineOrderProcess("");
      setState(true);
    }
  }

  return (
    <>
      <Header sectionName="Συχνές Ερωτήσεις" />
      <main className="common-questions-main-container">
        <div className="common-questions-buttons-container">
          <button className="question-buttons" onClick={AboutPayments}>
            <span className="show-hide-icon">➡</span>
            Μπορώ να πληρώσω με αντικαταβολή;
          </button>
          <span className="show-content">{showPayemntProcess}</span>
          <button className="question-buttons" onClick={AboutMethodesPayment}>
            <span className="show-hide-icon">➡</span> Μπορώ να πληρώσω με
            πιστωτική/χρεωστική κάρτα ή με τραπεζική κατάθεση;
          </button>
          <span className="show-content">{showMethodePaymentProcess}</span>
          <button className="question-buttons" onClick={AboutPhoneOrders}>
            <span className="show-hide-icon">➡</span> Μπορώ να κάνω τηλεφωνική
            παραγγελία;
          </button>
          <span className="show-content">{showPhoneOrderProcess}</span>
          <button className="question-buttons" onClick={AboutOnlineOrders}>
            <span className="show-hide-icon">➡</span> Ποία είναι τα βήματα για
            μια ηλεκτρονική παραγγελία;
          </button>
          <span className="show-content">{showOnlineOrderProcess}</span>
        </div>
        <div className="comon-questions-product-list">
          <ShowProductList />
        </div>
      </main>
      <Footer />
    </>
  );
}

export default CommonQuestionsPage;
