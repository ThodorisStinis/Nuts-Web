import type { NavButton } from "../../shared/nav-buttons.model";

export const footerMenuButtons: NavButton[] = [
  { id: "home", title: "Αρχική", navigateUrl: "/home" },
  { id: "company", title: "Εταιρεία", navigateUrl: "/company" },
  { id: "products", title: "Προϊόντα", navigateUrl: "/products" },
  { id: "stores", title: "Καταστήματα", navigateUrl: "/stores" },
  { id: "contact", title: "Επικοινωνία", navigateUrl: "/contact" },
];

export const footerInfoButtons: NavButton[] = [
  {
    id: "common-questions",
    title: "Συχνές Ερωτήσεις",
    navigateUrl: "/questions",
  },
  { id: "terms", title: "Όροι Χρήσης", navigateUrl: "/terms" },
  {
    id: "payments",
    title: "Τρόποι Πληρωμής",
    navigateUrl: "/payment-methodes",
  },
  {
    id: "about-delivery",
    title: "Τρόποι Αποστολής",
    navigateUrl: "/Shipping",
  },
  { id: "privacy", title: "Απόρρητο", navigateUrl: "/privacy" },
];
