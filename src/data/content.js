import { media } from '../shared/media.js'

export const NAV_ITEMS = [
  { label: 'Home', target: 0 },
  { label: 'Shop', target: 2 },
  { label: 'Services', target: 1 },
  { label: 'Blog', target: 3 },
]

export const HERO_CONTENT = {
  titleLines: ['Sweet moments,', 'freshly baked with', 'love'],
  textLines: [
    'Customized cakes, treats and every thing sweet',
    'for all your special moments.',
  ],
  primaryAction: {
    label: 'Shop Now',
    target: 2,
  },
}

export const COLLECTION_CONTENT = {
  eyebrow: 'See Collection',
  titleLines: ['OUR FINE HOME', 'MADE CHOCOLATES'],
  captions: [
    'There are some redeming factors in greeking text',
    'There are some redeming factors in greeking text',
    'There are some redeming factors in greeking text',
  ],
}

const PRODUCT_DESCRIPTION =
  'Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor.'

export const PRODUCT_CARDS = [
  {
    id: 'velvet-cake',
    image: media.productCake,
    title: '3-tier red velvet cake',
    description: PRODUCT_DESCRIPTION,
    price: '45.90 €',
  },
  {
    id: 'mille-feuille',
    image: media.productMilleFeuille,
    title: '3-tier red velvet cake',
    description: PRODUCT_DESCRIPTION,
    price: '45.90 €',
  },
  {
    id: 'cupcake-set',
    image: media.productCupcakes,
    title: '3-tier red velvet cake',
    description: PRODUCT_DESCRIPTION,
    price: '45.90 €',
  },
]

export const ARTICLE_CARDS = [
  {
    id: 'cake-slice',
    image: media.articleCakeSlice,
    day: '23',
    month: 'MAR',
    titleLines: ['How to make perfect', 'cakes at home'],
  },
  {
    id: 'cupcakes',
    image: media.articleCupcakes,
    day: '23',
    month: 'MAR',
    titleLines: ['How to make perfect', 'cakes at home'],
  },
  {
    id: 'chocolate-cake',
    image: media.articleChocolateCake,
    day: '23',
    month: 'MAR',
    titleLines: ['How to make perfect', 'cakes at home'],
  },
]

const REVIEW_TEXT =
  'Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation ullamco.'

export const CUSTOMER_REVIEWS = [
  {
    id: 'bianka',
    avatar: media.avatarBianka,
    name: 'Bianka P.',
    city: 'Bratislava, Slovakia',
    text: REVIEW_TEXT,
  },
  {
    id: 'jakub',
    avatar: media.avatarJakub,
    name: 'Jakub S.',
    city: 'Bratislava, Slovakia',
    text: REVIEW_TEXT,
  },
]

export const FOOTER_CONTENT = {
  about:
    'Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua.',
  columns: [
    {
      title: 'OUR STORES',
      items: ['SLOVAKIA', 'CZECH REPUBLIC', 'FINLAND', 'POLAND'],
    },
    {
      title: 'USEFUL LINKS',
      items: ['HOME', 'PRIVACY POLICY', 'TERMS CONDITIONS', 'CONTACT US'],
    },
  ],
}
