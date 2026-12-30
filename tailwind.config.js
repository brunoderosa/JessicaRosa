/** @type {import('tailwindcss').Config} */
const small = '4px';
export default {
  content: ['./index.html', './*.tsx', './pages/**/*.tsx', './components/**/*.tsx'],
  theme: {
    // Cantos quase retos e sem sombras em todo o site
    borderRadius: { none: '0', sm: small, DEFAULT: small, md: small, lg: small, xl: small, '2xl': small, '3xl': small, full: small },
    boxShadow: { none: 'none', sm: 'none', DEFAULT: 'none', md: 'none', lg: 'none', xl: 'none', '2xl': 'none' },
    extend: {},
  },
  plugins: [],
};
