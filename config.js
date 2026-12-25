const APP = 'https://app-invite.chamarlabs.com';

window.LANDING = {
  disponible: true,

  registro: false,

  appUrl: ['localhost', '127.0.0.1', ''].includes(location.hostname) ? 'http://localhost:4200' : APP,
  precioPro: '$399',               // pago único por evento, en MXN, con impuestos
  personasGratis: 15,              // límite del plan gratis (también en src/lib/plan.ts del back)

  legal: {
    responsable: 'Chamarlabs', // tu nombre completo o la razón social
    domicilio: 'Guadalajara, Jal.', 
    correo: 'hola@chamarlabs.com', 
    telefono: '--',
  },
};
