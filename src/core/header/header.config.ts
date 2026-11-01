import type { NavButton } from "../../shared/nav-buttons.model";

export const rightHeaderButtons: NavButton[] = [
  {
    id: "search",
    title: "🔍",
    navigateUrl: "/αναζήτηση",
  },
  {
    id: "basket",
    title: "🛒",
    navigateUrl: "/καλάθι",
  },
  {
    id: "login",
    title: "🔐",
    navigateUrl: "/λογαριασμός",
  },
];

export const headerButtons: NavButton[] = [
  {
    id: "home",
    title: "Αρχική",
    navigateUrl: "/αρχική",
  },
  {
    id: "company",
    title: "Εταιρεία",
    navigateUrl: "/εταιρεία",
  },
  {
    id: "products",
    title: "Προϊόντα",
    navigateUrl: "/προϊόντα",
    children: [
      {
        id: "nuts",
        title: "ΞΗΡΟΙ ΚΑΡΠΟΙ",
        children: [
          {
            id: "nuts-0",
            title: "Ωμοί ξηροί καρποί",
            navigateUrl: "/προϊόντα/ξηροί-καρποί?category=1",
          },
          {
            id: "nuts-1",
            title: "Ψημένοι Ξηροί Καρποί",
            navigateUrl: "/προϊόντα/ξηροί-καρποί",
          },
          {
            id: "nuts-2",
            title: "Ξηροί Καρποί Καραμελωμένοι",
            navigateUrl: "/προϊόντα/ξηροί-καρποί",
          },
          {
            id: "nuts-3",
            title: "Mix Ξηρών καρπών",
            navigateUrl: "/προϊόντα/ξηροί-καρποί",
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
            navigateUrl: "/προϊόντα/αποξηραμένοι-ξηροί-καρποί",
          },
          {
            id: "fruits-2",
            title: "Αποξηραμένα Φρούτα Με Ζάχαρη",
            navigateUrl: "/προϊόντα/αποξηραμένοι-ξηροί-καρποί",
          },
          {
            id: "fruits-3",
            title: "Ωσμωτικά Φρούτα Χωρίς Ζάχαρη",
            navigateUrl: "/προϊόντα/αποξηραμένοι-ξηροί-καρποί",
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
            navigateUrl: "/προϊόντα/σοκολάτες-ζαχαρώδη",
          },
          {
            id: "chocolates-candy-2",
            title: "Special Choco",
            navigateUrl: "/προϊόντα/σοκολάτες-ζαχαρώδη",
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
            navigateUrl: "/προϊόντα/ροφήματα",
          },
          {
            id: "drinks-2",
            title: "Ποτά",
            navigateUrl: "/προϊόντα/ροφήματα",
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
            navigateUrl: "/προϊόντα/βιολογικά",
          },
        ],
      },
    ],
  },
  {
    id: "stores",
    title: "Καταστήματα",
    navigateUrl: "/καταστήματα",
  },
  {
    id: "contact",
    title: "Επικοινωνία",
    navigateUrl: "/επικοινωνία",
  },
];
