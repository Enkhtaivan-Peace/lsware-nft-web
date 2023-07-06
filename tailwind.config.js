module.exports = {
  mode: "jit",
  content: [
    "./pages/**/*.{js,ts,jsx,tsx}",
    "./Components/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    container: {
      screens: {
        sm: '600px',
        md: '728px',
        lg: '984px',
        xl: '1240px',
        '2xl': '1410px',
      },
    },
    extend: {
      colors: {
        nogoon: '#4e4e4e',
        transWhite: 'rgba(255 , 255 , 255 , 0)',
        transBlack: 'rgba(0 , 0 , 0 , .4)',
        mainColor: '#0b0b0b',
        tabColor: '#fa0000',
        borderGray: 'rgb(217, 217, 217)',
        pinky: '#FE25D5' 
      },
      fontFamily: {
        noto: ['"Noto Sans KR"', 'sans-serif'],
        open: ['"Open Sans"', 'sans-serif'],
        heebo: ['Heebo', 'sans-serif'],
        poppins: ['Poppins', 'sans-serif'],
        mont: ['Montserrat', 'sans-serif'],
        inter: ['Inter', 'sans-serif'],
      },
      backgroundImage: {
        'profile-banner': "url('/pBanner.png')"
      }
    },
  },
  plugins: [
    require('tailwind-scrollbar-hide')
  ],
}