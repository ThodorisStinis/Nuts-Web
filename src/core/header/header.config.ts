import type { NavButton } from "../../shared/nav-buttons.model";

export const rightHeaderButtons: NavButton[] = [
  {
    id: "search",
    title: "🔍",
    navigateUrl: "/search",
  },
  {
    id: "basket",
    title: "🛒",
    navigateUrl: "/cart",
  },
  {
    id: "login",
    title: "🔐",
    navigateUrl: "/login",
  },
];

export const headerButtons: NavButton[] = [
  {
    id: "home",
    title: "Αρχική",
    navigateUrl: "/",
  },
  {
    id: "company",
    title: "Εταιρία",
    navigateUrl: "/company",
  },
  {
    id: "products",
    title: "Προϊόντα",
    navigateUrl: "/products",
    children: [
      {
        id: "nuts",
        title: "ΞΗΡΟΙ ΚΑΡΠΟΙ",
        children: [
          {
            id: "nuts-0",
            title: "Ωμοί ξηροί καρποί",
            navigateUrl: "/products/category/Ξηροί-καρποί",
          },
          {
            id: "nuts-1",
            title: "Ψημένοι Ξηροί Καρποί",
            navigateUrl: "/products/category/Ξηροί-Καρποί",
          },
          {
            id: "nuts-2",
            title: "Ξηροί Καρποί Καραμελωμένοι",
            navigateUrl: "/products/category/Ξηροί-Καρποί",
          },
          {
            id: "nuts-3",
            title: "Mix Ξηρών καρπών",
            navigateUrl: "/products/category/Ξηροί-Καρποί",
          },
        ],
      },
      {
        id: "fruits-0",
        title: "ΑΠΟΞΗΡΑΜΕΝΑ ΦΡΟΥΤΑ",
        children: [
          {
            id: "fruits-1",
            title: "Αποξηραμένα Φρούτα Χωρίς Ζάχαρη",
            navigateUrl: "/products/category/Αποξηραμένοι-Ξηροί-Καρποί",
          },
          {
            id: "fruits-2",
            title: "Αποξηραμένα Φρούτα Με Ζάχαρη",
            navigateUrl: "/products/category/Αποξηραμένοι-Ξηροί-Καρποί",
          },
          {
            id: "fruits-3",
            title: "Ωσμωτικά Φρούτα Χωρίς Ζάχαρη",
            navigateUrl: "/products/category/Αποξηραμένοι-Ξηροί-Καρποί",
          },
        ],
      },
      {
        id: "chocolates-candy-0",
        title: "ΣΟΚΟΛΑΤΕΣ - ΖΑΧΑΡΩΔΗ",
        children: [
          {
            id: "chocolates-candy-1",
            title: "Χεριοποίητες Σοκολάτες",
            navigateUrl: "/products/category/Σοκολάτες-Ζαχαρώδη",
          },
          {
            id: "chocolates-candy-2",
            title: "Special Choco",
            navigateUrl: "/products/category/Σοκολάτες-Ζαχαρώδη",
          },
        ],
      },
      {
        id: "drinks-0",
        title: "ΡΟΦΗΜΑΤΑ",
        children: [
          {
            id: "drinks-1",
            title: "Καφές",
            navigateUrl: "/products/category/Ροφήματα",
          },
          {
            id: "drinks-2",
            title: "Ποτά",
            navigateUrl: "/products/category/Ροφήματα",
          },
        ],
      },
      {
        id: "biological-0",
        title: "ΒΙΟΛΟΓΙΚΑ",
        children: [
          {
            id: "biological-1",
            title: "Δημητριακά - Νιφάδες",
            navigateUrl: "/products/SubCategory",
          },
          {
            id: "biological-2",
            title: "Σπόροι - Ίνες",
            navigateUrl: "/products/SubCategory",
          },

          {
            id: "biological-3",
            title: "Ζάχαρη - Γλυκαντικά",
            navigateUrl: "/products/SubCategory",
          },
          {
            id: "biological-4",
            title: "Superfoods - Πρωτεϊνες - Διάφορα Συμπληρώματα",
            navigateUrl: "/products/SubCategory",
          },
          {
            id: "biological-5",
            title: "Χυμοί",
            navigateUrl: "/products/SubCategory",
          },
        ],
      },
      {
        id: "special-0",
        title: " ",
        children: [
          {
            id: "special-1",
            title: "Δημητριακά - Μπάρες",
            navigateUrl: "/products/SubCategory",
          },
          {
            id: "special-2",
            title: "Superfoods",
            navigateUrl: "/products/SubCategory",
          },
          {
            id: "special-3",
            title: "Αλείμματα - Μέλι",
            navigateUrl: "/products/SubCategory",
          },
          {
            id: "special-4",
            title: "Μπαχαρικά - Βότανα - 'Οσπρια",
            navigateUrl: "/products/SubCategory",
          },
          {
            id: "special-5",
            title: "Συνθέσεις Δώρων - Καλάθια",
            navigateUrl: "/products/SubCategory",
          },
        ],
      },
    ],
  },
  {
    id: "stores",
    title: "Καταστήματα",
    navigateUrl: "/stores",
  },
  {
    id: "contact",
    title: "Επικοινωνία",
    navigateUrl: "/contact",
  },
];
