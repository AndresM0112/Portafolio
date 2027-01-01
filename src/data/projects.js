import amarella from "../assets/amarella.png";
import portafolio from "../assets/portafolio.png";
import motohours from "../assets/Motohours.png";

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
  {
  title: 'MotorHours',
  description:
    'Aplicación web para talleres de motocross. Registra pilotos, motos y horas de uso, y da seguimiento a cada servicio de alistamiento o reparación.',
  highlights: [
    'Perfiles y permisos por usuario, validados en el servidor y no solo en la interfaz',
    'API REST en Node.js y Express con MySQL, transacciones y sesión con JWT',
    'Dashboard de servicios por estado y permisos actualizados en tiempo real con Socket.IO',
  ],
  tags: ['React', 'Node.js', 'Express', 'MySQL', 'JWT', 'Socket.IO', 'PrimeReact'],
  image: motohours,
  liveUrl: 'https://andresm0112.github.io/MotorsHours/', 
  repoUrl: 'https://github.com/AndresM0112/MotorsHours', 
},
]