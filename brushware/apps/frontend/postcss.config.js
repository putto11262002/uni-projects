module.exports = {
    // plugins: [require('tailwindcss'), require('autoprefixer')], //this is the default
    plugins: {
      tailwindcss: { config: `${__dirname}/tailwind.config.js` },
      autoprefixer: {},
    },
  };