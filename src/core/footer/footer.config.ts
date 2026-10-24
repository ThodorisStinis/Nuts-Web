import type { NavButton } from "../../shared/nav-buttons.model";

export const footerMenuButtons: NavButton[] = [
  { id: "home", title: "Αρχική", navigateUrl: "/" },
  { id: "company", title: "Εταιρία", navigateUrl: "/company" },
  { id: "products", title: "Προϊόντα", navigateUrl: "/products" },
  { id: "stores", title: "Καταστήματα", navigateUrl: "/stores" },
  { id: "blog", title: "Blog", navigateUrl: "/blog" },
  { id: "contact", title: "Επικοινωνία", navigateUrl: "/contact" },
];

export const footerInfoButtons: NavButton[] = [
  {
    id: "common-questions",
    title: "Συχνές Ερωτήσεις",
    navigateUrl: "/common-questions",
  },
  { id: "terms", title: "Όροι Χρήσης", navigateUrl: "/terms" },
  { id: "payments", title: "Τρόποι Πληρωμής", navigateUrl: "/payments" },
  {
    id: "about-delivery",
    title: "Τρόποι Αποστολής",
    navigateUrl: "/about-delivery",
  },
  { id: "privacy", title: "Απόρηττο", navigateUrl: "/privacy" },
];
