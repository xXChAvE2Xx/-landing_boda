const APP = 'https://app-invite.chamarlabs.com';

window.LANDING = {
  // true: página completa. false: solo un aviso de que el servicio no está disponible.
  // Los términos y el aviso de privacidad se ven siempre.
  disponible: true,

  // false: la página se ve completa, pero en vez de «Crear mi invitación» dice «Próximamente».
  // Para cerrar de verdad las cuentas nuevas pon también REGISTRATION_OPEN=false en Railway.
  registro: false,

  appUrl: ['localhost', '127.0.0.1', ''].includes(location.hostname) ? 'http://localhost:4200' : APP,
  precioPro: '$399',               // pago único por evento, en MXN, con impuestos
  personasGratis: 15,              // límite del plan gratis (también en src/lib/plan.ts del back)

  legal: {
    responsable: 'Raul Antonio Chavez Aguirre', // tu nombre completo o la razón social
    domicilio: 'Álvaro Carrillo 1983San Miguel de Huentitán, 44300 Guadalajara, Jal.',   // calle, número, colonia, código postal, ciudad y estado
    correo: 'hola@chamarlabs.com', 
    telefono: '--',
  },
};
