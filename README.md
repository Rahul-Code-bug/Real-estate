# React + Vite

This template provides a minimal setup to get React working in Vite with HMR and some ESLint rules.

Currently, two official plugins are available:

- [@vitejs/plugin-react](https://github.com/vitejs/vite-plugin-react/blob/main/packages/plugin-react) uses [Oxc](https://oxc.rs)
- [@vitejs/plugin-react-swc](https://github.com/vitejs/vite-plugin-react/blob/main/packages/plugin-react-swc) uses [SWC](https://swc.rs/)

## React Compiler

The React Compiler is not enabled on this template because of its impact on dev & build performances. To add it, see [this documentation](https://react.dev/learn/react-compiler/installation).

## Expanding the ESLint configuration

If you are developing a production application, we recommend using TypeScript with type-aware lint rules enabled. Check out the [TS template](https://github.com/vitejs/vite/tree/main/packages/create-vite/template-react-ts) for information on how to integrate TypeScript and [`typescript-eslint`](https://typescript-eslint.io) in your project.


```text
ya formate hum kiya hai or name v same hai to iska hisab sa chalna ho ga or agr kuc add krna ho to kra ga name v yahi rha ga
Real-estate/
│
├── public/
│   ├── images/
│   ├── models/
│   └── fonts/
│
├── src/
│   ├── assets/
│   │
│   ├── components/
│   │   ├── Navbar.jsx
│   │   ├── Footer.jsx
│   │   ├── Loader.jsx
│   │   ├── PropertyCard.jsx
│   │   ├── SearchBar.jsx
│   │   └── CustomCursor.jsx
│   │
│   ├── sections/
│   │   ├── Hero.jsx
│   │   ├── FeaturedProperties.jsx
│   │   ├── AboutSection.jsx
│   │   ├── ProjectShowcase.jsx
│   │   └── Testimonials.jsx
│   │
│   ├── pages/
│   │   ├── Home.jsx
│   │   ├── Properties.jsx
│   │   ├── PropertyDetails.jsx
│   │   ├── About.jsx
│   │   ├── Contact.jsx
│   │   └── Admin.jsx
│   │
│   ├── animations/
│   │   ├── gsapConfig.js
│   │   ├── scrollAnimations.js
│   │   └── transitions.js
│   │
│   ├── hooks/
│   │   ├── useSmoothScroll.js
│   │   └── useGSAPAnimation.js
│   │
│   ├── services/
│   │   └── propertyApi.js
│   │
│   ├── layouts/
│   ├── routes/
│   ├── styles/
│   ├── App.jsx
│   └── main.jsx
│
└── package.json
```