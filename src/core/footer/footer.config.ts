import type { NavButton } from "../../shared/nav-buttons.model";

export const footerMenuButtons: NavButton[] = [
  { id: "home", title: "Αρχική", navigateUrl: "/αρχική" },
  { id: "company", title: "Εταιρεία", navigateUrl: "/εταιρεία" },
  { id: "products", title: "Προϊόντα", navigateUrl: "/προϊόντα" },
  { id: "stores", title: "Καταστήματα", navigateUrl: "/καταστήματα" },
  { id: "contact", title: "Επικοινωνία", navigateUrl: "/επικοινωνία" },
];

export const footerInfoButtons: NavButton[] = [
  {
    id: "common-questions",
    title: "Συχνές Ερωτήσεις",
    navigateUrl: "/συχνές-ερωτήσεις",
  },
  { id: "terms", title: "Όροι Χρήσης", navigateUrl: "/όροι-χρήσης" },
  { id: "payments", title: "Τρόποι Πληρωμής", navigateUrl: "/τρόποι-πληρωμής" },
  {
    id: "about-delivery",
    title: "Τρόποι Αποστολής",
    navigateUrl: "/τρόποι-αποστολής",
  },
  { id: "privacy", title: "Απόρρητο", navigateUrl: "/απόρρητο" },
];
