export type NavButton = {
  id: string;
  title: string;
  navigateUrl?: string;
  children?: NavButton[];
};
