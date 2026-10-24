// import Header from "../../../../core/header/header";
// import Footer from "../../../../core/footer/footer";
// import useAuth from "../../../../shared/auth-type/useAuth";
// import CurrentChoiceContainer from "../starter-category/starter-category";

// function CategoryProducts() {
//   const { categoryChoice, headerChoice } = useAuth();

//   return (
//     <>
//       <Header sectionName={headerChoice} />
//       <main className="main-category-products-container">
//         {categoryChoice.includes("nuts") ? (
//           <CurrentChoiceContainer
//             head1="Ωμοί Ξηροί Καρποί"
//             head2="Ψημένοι Ξηροί Καρποί"
//             head3="Ξηροί Καρποί Καραμελωμένοι"
//             head4="Mix Ξηροί Καρποί"
//           />
//         ) : categoryChoice.includes("fruits") ? (
//           <CurrentChoiceContainer
//             head1="Αποξηραμένα Φρούτα Χωρίς Ζάχαρη"
//             head2="Αποξηραμένα Φρούτα Με Ζάχαρη"
//             head3="Ωσμωτικά Φρούτα Χωρίς Ζάχαρη"
//           />
//         ) : categoryChoice.includes("chocolates-candy") ? (
//           <CurrentChoiceContainer
//             head1="Χεριοποίητες Σοκολάτες"
//             head2="Special Choco"
//           />
//         ) : categoryChoice.includes("drinks") ? (
//           <CurrentChoiceContainer head1="Καφές" head2="Ποτά" />
//         ) : categoryChoice.includes("biological") ? (
//           <CurrentChoiceContainer
//             head1="Δημητριακά - Νιφάδες"
//             head2="Σπόροι - Ίνες"
//             head3="Ζάχαρη - Γλυκαντικά"
//             head4="Superfoods - Πρωτεϊνες - Διάφορα Συμπληρώματα"
//             head5="Χυμοί"
//           />
//         ) : categoryChoice.includes("special") ? (
//           <CurrentChoiceContainer
//             head1="Δημητριακά - Μπάρες"
//             head2="Superfoods"
//             head3="Αλείμματα - Μέλι"
//             head4="Μπαχαρικά - Βότανα - 'Οσπρια"
//             head5="Συνθέσεις Δώρων - Καλάθια"
//           />
//         ) : (
//           "Loading..."
//         )}
//       </main>
//       <Footer />
//     </>
//   );
// }

// export default CategoryProducts;
