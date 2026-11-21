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
    navigateUrl: "/account",
  },
];

export const headerButtons: NavButton[] = [
  {
    id: "home",
    title: "Αρχική",
    navigateUrl: "/home",
  },
  {
    id: "company",
    title: "Εταιρεία",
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
        navigateUrl:
          "/products/nuts?category=raw-nuts&category=roasted-nuts&category=caramelized-nuts&category=mix-nuts",

        children: [
          {
            id: "nuts-0",
            title: "Ωμοί ξηροί καρποί",
            navigateUrl: "/products/nuts?category=raw-nuts",
          },
          {
            id: "nuts-1",
            title: "Ψημένοι Ξηροί Καρποί",
            navigateUrl: "/products/nuts?category=roasted-nuts",
          },
          {
            id: "nuts-2",
            title: "Ξηροί Καρποί Καραμελωμένοι",
            navigateUrl: "/products/nuts?category=caramelized-nuts",
          },
          {
            id: "nuts-3",
            title: "Mix Ξηρών καρπών",
            navigateUrl: "/products/nuts?category=mix-nuts",
          },
        ],
      },
      {
        id: "fruits",
        title: "ΑΠΟΞΗΡΑΜΕΝΑ ΦΡΟΥΤΑ",
        navigateUrl:
          "/products/dry-fruits?category=fruits-without-sugar&category=fruits&category=osmotically-fruits",
        children: [
          {
            id: "fruits-0",
            title: "Αποξηραμένα Φρούτα Χωρίς Ζάχαρη",
            navigateUrl: "/products/dry-fruits?category=fruits-without-sugar",
          },
          {
            id: "fruits-1",
            title: "Αποξηραμένα Φρούτα Με Ζάχαρη",
            navigateUrl: "/products/dry-fruits?category=fruits",
          },
          {
            id: "fruits-2",
            title: "Ωσμωτικά Φρούτα Χωρίς Ζάχαρη",
            navigateUrl: "/products/dry-fruits?category=osmotically-fruits",
          },
        ],
      },
      {
        id: "chocolates-candy",
        title: "ΣΟΚΟΛΑΤΕΣ - ΖΑΧΑΡΩΔΗ",
        navigateUrl:
          "/products/chocolates?category=hand-made-chocolates&category=special-choco",
        children: [
          {
            id: "chocolates-candy-0",
            title: "Χεριοποίητες Σοκολάτες",
            navigateUrl: "/products/chocolates?category=hand-made-chocolates",
          },
          {
            id: "chocolates-candy-1",
            title: "Special Choco",
            navigateUrl: "/products/chocolates?category=special-choco",
          },
        ],
      },
      {
        id: "drinks",
        title: "ΡΟΦΗΜΑΤΑ",
        navigateUrl: "/products/drinks?category=coffee&category=wines",
        children: [
          {
            id: "drinks-0",
            title: "Καφές",
            navigateUrl: "/products/drinks?category=coffee",
          },
          {
            id: "drinks-1",
            title: "Κρασιά",
            navigateUrl: "/products/drinks?category=wines",
          },
        ],
      },
      {
        id: "biological",
        title: "ΒΙΟΛΟΓΙΚΑ",
        navigateUrl: "/products/biological?category=flakes",
        children: [
          {
            id: "biological-0",
            title: "Δημητριακά - Νιφάδες",
            navigateUrl: "/products/biological?category=flakes",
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
