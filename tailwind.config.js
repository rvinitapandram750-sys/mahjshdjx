tailwind.config = {
      darkMode: 'class',
      theme: {
        extend: {
          colors: {
            navy: {
              50: 'rgb(var(--n50) / <alpha-value>)',
              100: 'rgb(var(--n100) / <alpha-value>)',
              600: 'rgb(var(--n600) / <alpha-value>)',
              700: 'rgb(var(--n700) / <alpha-value>)',
              800: 'rgb(var(--n800) / <alpha-value>)',
              900: 'rgb(var(--n900) / <alpha-value>)',
              950: 'rgb(var(--n950) / <alpha-value>)'
            },
            brand: {
              400: 'rgb(var(--b400) / <alpha-value>)',
              500: 'rgb(var(--b500) / <alpha-value>)',
              600: 'rgb(var(--b600) / <alpha-value>)',
              700: 'rgb(var(--b700) / <alpha-value>)'
            }
          },
          fontFamily: {
            sans: ['Cairo', 'Inter', 'Segoe UI', 'Tahoma', 'sans-serif']
          }
        }
      }
    };
