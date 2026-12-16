import colors from 'tailwindcss/colors';
export default {
  darkMode: 'class',
  content: ['./index.html', './App.tsx', './constants.tsx', './{components,pages,context}/**/*.tsx'],
  theme: { extend: { colors: { cyan: colors.orange }, fontFamily: { sans: ['Inter', 'sans-serif'], display: ['Space Grotesk', 'sans-serif'] } } },
};
