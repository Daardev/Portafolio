export const siteContent = {
  meta: {
    title: 'Portfolio Darwin Muñoz',
  },
  hero: {
    eyebrow: 'Darwin Muñoz Arce',
    title: 'Desarrollador FullStack JS',
    description:
      'Cuento con 4 años de experiencia en desarrollo web, creando soluciones modernas, funcionales y bien estructuradas. Me enfoco en construir productos digitales que aporten valor real, combinando rendimiento, escalabilidad y una ejecución técnica sólida.',
    image: {
      src: '/img/personal.png',
      alt: 'Foto personal',
    },
  },
  stack: {
    eyebrow: 'Stack',
    title: 'Tecnologías principales',
    items: [
      { name: 'Tailwind CSS', iconId: 'tailwind-icon', hoverColor: '06B6D4' },
      { name: 'Vite', iconId: 'vite-icon', hoverColor: '9135FF' },
      { name: 'Node.js', iconId: 'nodejs-icon', hoverColor: '5FA04E' },
      { name: 'Firebase', iconId: 'firebase-icon', hoverColor: 'FFCA28' },
      { name: 'Supabase', iconId: 'supabase-icon', hoverColor: '3ECF8E' },
      { name: 'Mercado Pago', iconId: 'mercadopago-icon', hoverColor: '00B1EA' },
      { name: 'Transbank', iconId: 'transbank-icon', hoverColor: '00AEEF' },
      { name: 'JavaScript', iconId: 'javascript-icon', hoverColor: 'F7DF1E' },
      { name: 'Astro', iconId: 'astro-icon', hoverColor: 'BC52EE' },
      { name: 'Vercel', iconId: 'vercel-icon', hoverColor: '93C5FD' },
      { name: 'Cloudflare', iconId: 'cloudflare-icon', hoverColor: 'F38020' },
      { name: 'WordPress', iconId: 'wordpress-icon', hoverColor: '21759B' },
      { name: 'Git', iconId: 'git-icon', hoverColor: 'F05032' },
      { name: 'GitHub', iconId: 'github-icon', hoverColor: '9CA3AF' },
      { name: 'Cloudinary', iconId: 'cloudinary-icon', hoverColor: '3448C5' },
      { name: 'Figma', iconId: 'figma-icon', hoverColor: 'F24E1E' },
      { name: 'Stitch', iconId: 'stitch-icon', hoverColor: 'F5A3D7' },
    ],
  },
  projects: {
    eyebrow: 'Proyectos',
    title: 'Proyectos destacados',
    description: 'Una muestra de trabajos recientes con foco en diseño, rendimiento e interacción.',
    items: [
      {
        title: 'Araucanía Propiedades',
        tag: 'Destacado',
        description:
          'Araucanía Propiedades es una plataforma inmobiliaria desarrollada para centralizar la publicación, administración y visualización de propiedades. El proyecto incorpora gestión de usuarios, planes de suscripción y herramientas enfocadas en optimizar la operación comercial dentro del rubro inmobiliario.',
        href: 'https://araucaniapropiedades.cl',
        mediaImage: '/img/araucania-1200x630.jpg',
        icons: [
          'astro-icon',
          'nodejs-icon',
          'firebase-icon',
          'mercadopago-icon',
          'vercel-icon',
          'github-icon',
          'javascript-icon',
          'cloudinary-icon',
        ],
      },
      {
        title: 'Araukan',
        tag: 'Destacado',
        description:
          'Araukan.cl es un ecommerce desarrollado en WordPress a partir de un diseño personalizado en Figma, orientado a la venta de equipamiento outdoor y carpas de techo. El proyecto integra Transbank y una estructura enfocada en usabilidad, identidad de marca y conversión comercial.',
        href: 'https://araukan.cl',
        mediaImage: '/img/araukan.webp',
        icons: ['wordpress-icon', 'figma-icon', 'transbank-icon'],
      },
      {
        title: 'Inglés Canadiense',
        tag: 'Destacado',
        description:
          'Inglés Canadiense es un sitio web corporativo desarrollado en WordPress a partir de un diseño personalizado en Figma, orientado a presentar servicios de formación con una estructura clara y profesional. El proyecto incorpora una experiencia multiidioma en inglés, español, alemán y francís, enfocada en accesibilidad, alcance internacional y usabilidad.',
        href: 'https://inglescanadiense.cl',
        mediaImage: '/img/ingles.png',
        icons: ['wordpress-icon', 'tailwind-icon', 'javascript-icon', 'cloudflare-icon', 'vercel-icon'],
      },
    ],
  },
  contact: {
    eyebrow: 'Contacto',
    title: 'Hablemos de tu proyecto',
    description:
      'Si tienes una idea, una mejora o un proyecto en marcha, escríbeme y coordinamos una propuesta.',
    form: {
      nameLabel: 'Nombre',
      emailLabel: 'Correo electrónico',
      subjectLabel: 'Asunto',
      messageLabel: 'Mensaje',
      submitLabel: 'Enviar mensaje',
      placeholders: {
        name: 'Tu nombre',
        email: 'tu@email.com',
        subject: '\u00bfEn qué puedo ayudarte?',
        message: 'Cuéntame un poco de tu proyecto...',
      },
      successMessage: 'Mensaje enviado correctamente. Te responderé pronto.',
      errorMessage: 'No se pudo enviar. Inténtalo nuevamente.',
      sendingMessage: 'Enviando...',
    },
  },
  footer: {
    navigation: {
      eyebrow: 'Navegación',
      title: 'Secciones',
      links: [
        { label: 'Inicio', href: '#inicio' },
        { label: 'Stack', href: '#stack' },
        { label: 'Proyectos', href: '#proyectos' },
        { label: 'Contacto', href: '#contacto' },
      ],
    },
    social: {
      eyebrow: 'Redes',
      title: 'Sigamos conectados',
      links: [
        { label: 'LinkedIn', href: 'https://www.linkedin.com/in/darwin-munoz-arce', iconId: 'linkedin-icon' },
        { label: 'Instagram', href: 'https://www.instagram.com/cofradiapartner', iconId: 'instagram-icon' },
        { label: 'GitHub', href: 'https://github.com/Daardev', iconId: 'github-icon' },
      ],
    },
    copy: '\u00a9 2026 Darwin Muñoz Arce. Todos los derechos reservados.',
  },
}
