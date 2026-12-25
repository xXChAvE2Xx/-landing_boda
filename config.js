const APP = 'https://app-invite.chamarlabs.com';

window.LANDING = {
  disponible: true,

  registro: false,

  appUrl: ['localhost', '127.0.0.1', ''].includes(location.hostname) ? 'http://localhost:4200' : APP,
  precioPro: '$399',               // pago único por evento, en MXN, con impuestos
  personasGratis: 15,              // límite del plan gratis (también en src/lib/plan.ts del back)

  legal: {
    responsable: 'Raul Antonio Chavez Aguirre', // tu nombre completo o la razón social
    domicilio: 'Álvaro Carrillo 1983 San Miguel de Huentitán, 44300 Guadalajara, Jal.', 
    correo: 'hola@chamarlabs.com', 
    telefono: '--',
  },
};
