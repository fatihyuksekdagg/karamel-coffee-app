/** @type {import('tailwindcss').Config} */
module.exports = {
  content: ['./app/**/*.{js,jsx,ts,tsx}', './components/**/*.{js,jsx,ts,tsx}'],
  presets: [require('nativewind/preset')],
  theme: {
    extend: {
      colors: {
        espresso:   '#2C1810',
        terracotta: '#C4622D',
        cream:      '#F5ECD7',
        latte:      '#D4A96A',
        sage:       '#7A8C6E',
        foam:       '#FAF6EE',
        bark:       '#8B5E3C',
        charcoal:   '#1A1A1A',
        mist:       '#6B6B6B',
        border:     '#E8DCC8',
      },
      fontFamily: {
        playfair: ['PlayfairDisplay_700Bold'],
        'playfair-regular': ['PlayfairDisplay_400Regular'],
        'dm-sans': ['DMSans_400Regular'],
        'dm-sans-medium': ['DMSans_500Medium'],
        'dm-sans-bold': ['DMSans_700Bold'],
      },
    },
  },
  plugins: [],
};
