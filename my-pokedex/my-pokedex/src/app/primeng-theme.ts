import { definePreset } from '@primeuix/themes';
import Material from '@primeuix/themes/material';

/** Material preset with the deep purple primary of the former md-light-deeppurple theme. */
export const PokedexTheme = definePreset(Material, {
  semantic: {
    primary: {
      50: '#ede7f6',
      100: '#d1c4e9',
      200: '#b39ddb',
      300: '#9575cd',
      400: '#7e57c2',
      500: '#673ab7',
      600: '#5e35b1',
      700: '#512da8',
      800: '#4527a0',
      900: '#311b92',
      950: '#1f1060',
    },
  },
});
