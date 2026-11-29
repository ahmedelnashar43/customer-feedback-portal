import { mode } from '@chakra-ui/theme-tools';

const brand = {50: '#faf4f8', 100: '#f3e5ee', 200: '#e6cddd', 300: '#d0a4bf', 400: '#ad6f96', 500: '#87446c', 600: '#713454', 700: '#51243e', 800: '#382032', 900: '#251520'};
const body = '"Segoe UI", Tahoma, Arial, sans-serif';

export const globalStyles = {
  fonts: { body, heading: body },
  colors: {
    brand,
    brandScheme: brand,
    brandTabs: brand,
    cream: { 50: '#fcf8f2', 100: '#f6efe5', 200: '#ebe0d1' },
    secondaryGray: {100: '#f3efeb', 200: '#e9e0da', 300: '#f7f4f0', 400: '#e1d7d2', 500: '#77666e', 600: '#62535b', 700: '#51434b', 800: '#42363d', 900: '#302830'},
    navy: {50: '#f8f2f6', 100: '#e8dce4', 200: '#d1becd', 300: '#b69eaf', 400: '#927989', 500: '#735e6c', 600: '#53414d', 700: '#382930', 800: '#2a2027', 900: '#1e161d'},
    gray: { 100: '#f4eeeb' },
  },
  styles: {
    global: (props) => ({
      body: {
        bg: mode('cream.50', 'navy.900')(props),
        color: mode('navy.800', 'cream.50')(props),
      },
      '::selection': { bg: 'brand.200', color: 'brand.900' },
    }),
  },
};
