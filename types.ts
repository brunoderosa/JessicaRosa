
export interface Service {
  id: string;
  title: string;
  description: string;
  image: string;
  imageAlt: string;
  cardImage?: string;
  cardImageAlt?: string;
  fullDescription: string;
  benefits?: string[];
}

export enum RoutePath {
  Home = '/',
  About = '/sobre',
  Services = '/servicos',
  Contact = '/contato',
  HowItWorks = '/como-funciona',
  Reviews = '/avaliacoes',
  Privacy = '/privacidade',
  Blog = '/blog',
  Refund = '/reembolso-plano-de-saude'
}
