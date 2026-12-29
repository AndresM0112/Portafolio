export const profile = {
  name: 'Andrés Murillo',
  role: 'Desarrollador Full Stack',
headline: 'Del código',
  headlineAccent: 'al servidor.',
  description:
    'Construyo, pruebo y despliego aplicaciones web que funcionan en producción, no solo en mi computador.',
  availability: 'Disponible para práctica profesional',
  cvUrl: '/cv-andres-murillo.pdf',
  whatsappUrl: 'https://wa.me/573134692836',
  github: 'https://github.com/AndresM0112',
  linkedin: 'https://www.linkedin.com/in/jose-andres-murillo-manco-631245310',
  email: 'andresmurillo0112@gmail.com',
    about: [
    'Soy desarrollador full stack y estudiante de octavo semestre de Ingeniería de Software en la Corporación Universitaria Iberoamericana, donde también curso la Especialización en Inteligencia Artificial. Me formé como Tecnólogo en Análisis y Desarrollo de Sistemas de Información en el SENA.',
    'He trabajado como desarrollador full stack, analista de datos y analista de automatización de pruebas. Esa combinación me dio algo que valoro mucho: no solo escribo el código, también lo pruebo y lo llevo a producción. Hoy mantengo el catálogo web de un spa real, desde el frontend en React hasta el servidor Linux donde corre.',
    'Busco una práctica profesional donde pueda aportar en desarrollo web, pruebas y despliegue, y seguir creciendo dentro de un equipo.',
  ],
  facts: [
    { label: 'Formación', value: 'Ingeniería de Software · 8.º semestre' },
    { label: 'Ubicación', value: 'Medellín, Colombia' },
    { label: 'Idiomas', value: 'Español nativo · Inglés A2' },
    { label: 'Enfoque', value: 'Desarrollo web, QA y despliegue' },
  ],
}

export const contactLinks = [
  {
    label: 'Correo',
    value: profile.email,
    href: `mailto:${profile.email}`,
    external: false,
  },
  {
    label: 'WhatsApp',
    value: '+57 313 469 2836',
    href: profile.whatsappUrl,
    external: true,
  },
  {
    label: 'LinkedIn',
    value: 'jose-andres-murillo-manco',
    href: profile.linkedin,
    external: true,
  },
  {
    label: 'GitHub',
    value: 'AndresM0112',
    href: profile.github,
    external: true,
  },
]