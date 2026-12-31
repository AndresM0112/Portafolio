import amarella from "../assets/amarella.png";
import portafolio from "../assets/portafolio.png";

export const projects = [
  {
    title: 'Amarella Rosé Spa',
    description:
      'Catálogo web para un spa real con panel de administración. Desarrollado de punta a punta, desde la base de datos hasta el servidor en producción.',
    highlights: [
      'Panel de administración con inicio de sesión (JWT) y rutas protegidas',
      'API REST en Node.js y Express con MySQL y transacciones',
      'Desplegado en un servidor Linux con Nginx, PM2 y HTTPS',
    ],
    tags: ['React', 'Node.js', 'Express', 'MySQL', 'JWT', 'Nginx', 'Cloudflare Pages'],
    image: amarella,
    liveUrl: 'https://amarella-rose.pages.dev',
    repoUrl: 'https://github.com/AndresM0112/AmarellaRos-Spa',
  },
  {
    title: 'Portafolio personal',
    description:
      'Este sitio: portafolio responsive con modo claro y oscuro, construido con componentes reutilizables y datos separados de la vista.',
    highlights: [
      'Tema claro/oscuro con preferencia guardada y detección del sistema',
      'Diseño responsive con menú móvil y grillas sin media queries',
      'Accesibilidad: HTML semántico y atributos ARIA en la navegación',
    ],
    tags: ['React', 'Vite', 'CSS3', 'Cloudflare Pages'],
    image: portafolio,
    liveUrl: 'https://andresmurillo.pages.dev/',
    repoUrl: 'https://github.com/AndresM0112/portafolio',
  },
]