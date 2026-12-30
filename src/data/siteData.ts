export const ASSETS = {
  logoLight:
    'https://lh3.googleusercontent.com/aida/ALJJyrDSxq_5CUNDztEyEzj1i3BrGUBpLNVjlrFJb5de7fsfkxAXKtZmPyZ9If1bL9lZ8cWhloTB10_urGVcZvOI_GprY0SMMnOeGL97hxHKH0T7MJR6HcZjcMalTFj_gyK74PEK6lt7-4ezSST0afSh9jpBwVEBnqO2jf2EVonGNvxQTJP1ReMMXvQetsYdqO7uP32bpn8p-be8UrQ9VL-kpYkvCvUK4Zy3BWiLS6Mx0MD4NAGpg9N4lwGo6nVIKXdTpxFs',
  logoDark:
    'https://lh3.googleusercontent.com/aida/ALJJyrCutoKDLNBhaigxuhkY4EoLs-s_K187AonuadSqO19bA9GgtfUW6usfeWMc977D7UzYRblDoDl5yYjCMQuY-Z_7F5VY_BCHwex0NjxsgyBS0cGMgyPkLBVzW4C6ugI0LrNm0SPsK1x2kzDrUWWi2xMCTvon3_b7MmFxRGzDWwW0wS6qYbVh-fuJM2VFmhqcZfqfyFBXi4xzso9u6hly15EJt1ebcmw8fUaqMTvJoPJKC3-JyddW82ScgGC-',
  heroBeans:
    'https://lh3.googleusercontent.com/aida/ALJJyrBB79cD1VVnG7Khr7oE0Y2Ri6jtY3nYQwa17lPu1PrPOoASDpiSw1qbmMmdCx1F1_WfbbDvge-5e3tjmIFri71gcz2oLcpra60U1J-JjkHZvS9qx-H4dyZEW_DuTM1cPoyyFkeD5FtSeQzjbNBZCvyQbxrwt8SjjvRhj1TRN6GTTAqLDWH5okby4BJPwrsDudM3TuZrymDO9x95GPjg_DXmeQt8p6E2iHniP-FbmMHJ9J89VA',
  aboutCraft:
    'https://lh3.googleusercontent.com/aida/ALJJyrAZTcsagnhEQau7abAnYImr9gjWQH7mdgSrC4z47267Zz7CPpTYS0SeR4vYQMelJRzlT5sKPhDSftmEY39wM9SX31oX_CplD0B-yA_m5yJ9G4Jdc4YKMYvGc528pk9TVDKOZUnMLutiSa57rl0RQDEThoYjg6Hj2q9fD8FPvPk28mG7Lo1OIMmzcWVpIIcyo7ji3AjoiNa94H4aq9jspXhcdXnSsR2Sv7k3kPkogJll61p6Uq9X',
  productArabica:
    'https://lh3.googleusercontent.com/aida/ALJJyrDw13PmO0taf5ZR-z2WCntl2zeM665SNqUroxT2J-nVhHViYsqnNcvzgPh2qxGRRt1fbrUcstxtidbKeKA9_eo9qi5MS-v_8q1XAh8kcwdeErCvwsJa9VsT6viVekU9TPK80HoMyx-zQK2gaxnkrzDz6zXJ2LBNMc1yBtPar_2Y7r4ZGic7iL2OyMsUoUXNg45nt7UcDrUWWcZpATctm2VkQOSCDiYnswFQI2n9sxaJKGJkojwvWQLZIwc',
  productRobusta:
    'https://lh3.googleusercontent.com/aida/ALJJyrDdvxCrG_yXsickz3qrvEe7QXcfyZm0xk-2DLXJNdLTzXTAfDjSgp895uyZsiUVz1fMWVNsZ3dYUa3qLJk7QlR5vj4TvIsFwqQpWFsm-H2Txf0XXPxHy2WGF-UvdXy1gh7IxShZqKkb7bn6nJOF_lWIAV1H1nyUzALEL-7m59t138V7qWOp83ryRsB6-zlC-eotCnlbC80HRY3zC_PuF7VRpAMvmgFZDOcxiOog6L8FIuusyCzYoMiw3zY',
  productGreen:
    'https://lh3.googleusercontent.com/aida/ALJJyrA7h3yofRhb8UPxQa5zOQF96frzhtAFglKIAPKcgog74RIV0q6_7AWH3eV54EllLOq8i2jGaEUf8tWESvV16LjDPaGw-5X8tGsNduUssYsGIbdwEvBMGi8dZ8KXKcguvF9L8rRKl4AwYKk_RWebUDdBe9dQSjHKyyATO5O-1aSYFah4WMczO8R6a9nOVPIhSi8vUUcvksJD8jCp4IjqnMDeCWDlfe6sP1DBO8xj-oPipGkxJ3T-m_Gb',
} as const;

export type ProductCategory = 'all' | 'single-origin' | 'espresso-blend' | 'green-coffee';

export interface ProductItem {
  id: string;
  category: Exclude<ProductCategory, 'all'>;
  kicker: string;
  name: string;
  description: string;
  image: string;
  imageAlt: string;
}

export const PRODUCT_FILTERS: { id: ProductCategory; label: string }[] = [
  { id: 'all', label: 'All' },
  { id: 'single-origin', label: 'Single Origin' },
  { id: 'espresso-blend', label: 'Espresso Blend' },
  { id: 'green-coffee', label: 'Green Coffee' },
];

export const PRODUCTS: ProductItem[] = [
  {
    id: 'arabica',
    category: 'single-origin',
    kicker: 'Single Origin · Medium Roast',
    name: 'Signature Estate Arabica',
    description:
      'Balanced sweetness with tasting notes of dark cocoa, toasted almond, and warm cardamom spice.',
    image: ASSETS.productArabica,
    imageAlt: 'Signature Estate Arabica whole roasted coffee beans',
  },
  {
    id: 'espresso',
    category: 'espresso-blend',
    kicker: 'Espresso Blend · Dark Roast',
    name: 'Roastery Gold Espresso',
    description:
      'Rich, syrupy body with dense hazelnut crema and low acidity, engineered for high-volume espresso bars.',
    image: ASSETS.productRobusta,
    imageAlt: 'Roastery Gold Espresso dark roast coffee beans',
  },
  {
    id: 'green',
    category: 'green-coffee',
    kicker: 'Unroasted · Grade AA & PB',
    name: 'Export Green Coffee Lots',
    description:
      'Washed and natural unroasted specialty green beans packed in GrainPro-lined jute bags for global roasters.',
    image: ASSETS.productGreen,
    imageAlt: 'Export Green Coffee unroasted beans in jute tray',
  },
];

export const INQUIRY_PRODUCT_OPTIONS = [
  'Signature Estate Arabica',
  'Roastery Gold Espresso',
  'Export Green Coffee Lots',
  'Wholesale & Custom Roast',
] as const;

export const NAV_LINKS = [
  { href: '#about', label: 'About' },
  { href: '#products', label: 'Products' },
  { href: '#how-to-find-us', label: 'How to Find Us', accent: true },
] as const;

export const CONTACT_INFO = {
  company: 'Wayan Bean Global FZ. LLC',
  location: 'Dubai, United Arab Emirates',
  coordinates: '25.2048° N, 55.2708° E',
  email: 'info@wayanbean.com',
  phoneDisplay: '+971 55 716 4469',
  phoneHref: 'tel:+971557164469',
  whatsappNumber: '918589900277',
  whatsappDisplay: '+91 8589900277',
  mapsUrl: 'https://maps.google.com/?q=Dubai,UAE',
} as const;
