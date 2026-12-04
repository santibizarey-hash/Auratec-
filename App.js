import React, { useState, useMemo } from 'react';
import {
  SafeAreaView,
  View,
  Text,
  ScrollView,
  TouchableOpacity,
  TextInput,
  Image,
  StyleSheet,
  Modal,
  Alert,
  Linking,
  StatusBar,
  Platform,
} from 'react-native';

let LocalAuthentication = null;
try {
  LocalAuthentication = require('expo-local-authentication');
} catch (e) {
  LocalAuthentication = null;
}

// ============================================================================
// DATOS CORPORATIVOS, CATÁLOGO, SOPORTE, VIDEOS Y PRESENTACIÓN DE AURATEC
// ============================================================================

const COMPANY_INFO = {
  name: 'AURATEC',
  slogan: 'Tecnología de Alto Rendimiento y Soporte Técnico Especializado',
  tagline: 'SOLUCIONES TECNOLÓGICAS INTEGRALES • HARDWARE & SOPORTE',
  mission:
    'Brindar soluciones tecnológicas confiables, accesibles y de alto rendimiento mediante la comercialización de periféricos y equipos de cómputo seleccionados, complementadas con soporte técnico especializado, mantenimiento preventivo y correctivo, y diagnóstico asistido por inteligencia artificial para optimizar la productividad de estudiantes, hogares y empresas.',
  vision:
    'Consolidarnos como la empresa referente en innovación tecnológica, equipamiento de cómputo y soporte técnico integral en nuestra región, destacando por la excelencia en nuestros productos, la rapidez de respuesta en cada servicio y la integración de herramientas digitales inteligentes al servicio de nuestros clientes.',
  values: [
    {
      title: 'Precisión Técnica',
      desc: 'Cada diagnóstico, ensamblaje y reparación se ejecuta bajo protocolos rigurosos de verificación de hardware y software.',
    },
    {
      title: 'Transparencia Total',
      desc: 'Cotizaciones claras, explicación detallada de cada falla detectada y garantía escrita en productos y servicios.',
    },
    {
      title: 'Innovación Continua',
      desc: 'Integramos herramientas de pre-diagnóstico inteligente y plataformas multiplataforma para atender al cliente sin demoras.',
    },
    {
      title: 'Compromiso y Rapidez',
      desc: 'Entendemos que tu equipo es tu herramienta principal de estudio o trabajo; priorizamos tiempos de entrega ágiles.',
    },
  ],
  offerings: [
    {
      code: '01',
      title: 'Venta de Periféricos y Hardware',
      desc: 'Monitores de alta tasa de refresco, teclados mecánicos, mouse ópticos de precisión, unidades SSD NVMe, memorias RAM y accesorios gamer y de oficina.',
    },
    {
      code: '02',
      title: 'Mantenimiento Preventivo y Correctivo',
      desc: 'Limpieza interna profunda, cambio de pasta térmica de alto rendimiento, optimización térmica, reparación de fallas de arranque y limpieza de conectores.',
    },
    {
      code: '03',
      title: 'Formateo, Sistemas y Redes',
      desc: 'Instalación limpia de Windows 10/11 y distribuciones Linux, respaldo de información, configuración de controladores y optimización del sistema.',
    },
    {
      code: '04',
      title: 'Asistente IA de Pre-Diagnóstico',
      desc: 'Orientación inmediata para identificar cuellos de botella, sobrecalentamiento o elegir los componentes ideales según tu presupuesto.',
    },
  ],
  metrics: [
    { label: 'Garantía Directa', value: '12 Meses' },
    { label: 'Diagnóstico Inicial', value: '24 Horas' },
    { label: 'Soporte Especializado', value: '100% Técnico' },
    { label: 'Cobertura Regional', value: 'Domicilio / Taller' },
  ],
  contact: {
    email: 'contacto@auratec.mx',
    supportEmail: 'soporte@auratec.mx',
    phone: '+52 55 4890 3210',
    whatsapp: 'https://wa.me/525548903210',
    hours: 'Lunes a Sábado de 9:00 a.m. a 7:00 p.m.',
    location: 'Valle de Chalco Solidaridad / Zona Oriente, Estado de México',
  },
};

const TEAM_MEMBERS = [
  {
    id: 'tm-1',
    name: 'Jesús Mateo Rubio Torresilla',
    role: 'Director General & Arquitectura de Software',
    area: 'Dirección Ejecutiva y Desarrollo',
    bio: 'Especialista en soporte y mantenimiento de cómputo, diseño de arquitectura multiplataforma (web y móvil), integración de seguridad biométrica y soluciones inteligentes orientadas al cliente.',
    skills: ['Arquitectura Web & App', 'Soporte Hardware/Software', 'Seguridad y Sistemas', 'Liderazgo de Proyecto'],
    experience: 'Responsable de la visión estratégica de AURATEC, desarrollo de la plataforma digital y supervisión técnica general.',
    photo: require('./assets/Integrante1.jpeg'),
  },
  {
    id: 'tm-2',
    name: 'Integrante 2 — Operaciones Técnicas',
    role: 'Líder de Soporte Técnico y Ensamblaje',
    area: 'Ingeniería de Hardware',
    bio: 'Encargado de diagnóstico avanzado de placas base, mantenimiento preventivo y correctivo, aplicación de compuestos térmicos y ensamblaje de equipos de alto rendimiento.',
    skills: ['Ensamblaje de PC', 'Mantenimiento Térmico', 'Diagnóstico Electrónico', 'Optimización BIOS'],
    experience: 'Coordina el taller técnico y los protocolos de recuperación de equipos portátiles y de escritorio.',
    photo: require('./assets/integrante2.jpeg'),
  },
  {
    id: 'tm-3',
    name: 'Integrante 3 — Gestión Comercial',
    role: 'Coordinación de Ventas y Atención al Cliente',
    area: 'Comercial y Postventa',
    bio: 'Responsable de asesoría personalizada en selección de periféricos, gestión de catálogo, elaboración de cotizaciones empresariales y seguimiento postventa.',
    skills: ['Asesoría Comercial', 'Gestión de Inventario', 'Atención al Cliente', 'Cotizaciones'],
    experience: 'Garantiza que cada cliente reciba el periférico o componente exacto para su necesidad y presupuesto.',
    photo: require('./assets/integrante3.jpeg'),
  },
  {
    id: 'tm-4',
    name: 'Integrante 4 — Infraestructura y Redes',
    role: 'Especialista en Sistemas Operativos y Seguridad',
    area: 'Sistemas y Conectividad',
    bio: 'Enfocado en despliegue de sistemas operativos Windows y Linux, respaldo seguro de datos, configuración de redes locales y protección contra malware.',
    skills: ['Windows / Linux', 'Redes LAN/Wi-Fi', 'Respaldo de Datos', 'Seguridad Informática'],
    experience: 'Supervisa la estabilidad lógica de los equipos entregados y las configuraciones de red para hogares y oficinas.',
    photo: require('./assets/integrante4.jpeg'),
  },
  {
    id: 'tm-5',
    name: 'Integrante 5 — Control de Calidad y Logística',
    role: 'Analista de Pruebas de Rendimiento y Entregas',
    area: 'Calidad y Logística',
    bio: 'Encargado de ejecutar pruebas de estrés, verificar estándares de funcionamiento en cada periférico o computadora antes de su entrega y coordinar envíos.',
    skills: ['Pruebas de Estrés', 'Control de Calidad', 'Logística de Entrega', 'Documentación Técnica'],
    experience: 'Certifica mediante checklist técnico que ningún equipo salga sin cumplir los estándares de AURATEC.',
    photo: require('./assets/integrante5.jpeg'),
  },
];

const PRODUCT_CATEGORIES = ['Todos', 'Monitores', 'Teclados', 'Mouse', 'Audio', 'Componentes'];

const PRODUCTS = [
  {
    id: 'PRD-001',
    name: 'Monitor AURATEC Vision 24" 165Hz IPS',
    cat: 'Monitores',
    price: 3490,
    stock: 14,
    badge: 'MÁS VENDIDO',
    shortDesc: 'Panel IPS Full HD de 24 pulgadas, 1ms MPRT, FreeSync/G-Sync compatible y marcos ultradelgados.',
    specs: [
      'Resolución: 1920 x 1080 (Full HD) a 165Hz',
      'Tiempo de respuesta: 1ms (MPRT)',
      'Conectividad: 2x HDMI 2.0, 1x DisplayPort 1.4',
      'Tecnología Flicker-Free y Filtro de Luz Azul',
    ],
  },
  {
    id: 'PRD-002',
    name: 'Monitor Curvo AURATEC Horizon 27" QHD',
    cat: 'Monitores',
    price: 4890,
    stock: 8,
    badge: 'ALTA RESOLUCIÓN',
    shortDesc: 'Pantalla curva 1500R de 27 pulgadas 2K QHD, 144Hz y cobertura sRGB del 99% para diseño y gaming.',
    specs: [
      'Resolución: 2560 x 1440 (2K QHD) a 144Hz',
      'Curvatura inmersiva 1500R',
      'Soporte ajustable en inclinación y montaje VESA 100x100',
      'Incluye cable DisplayPort de alta velocidad',
    ],
  },
  {
    id: 'PRD-003',
    name: 'Teclado Mecánico AURATEC K87 RGB TKL',
    cat: 'Teclados',
    price: 1150,
    stock: 22,
    badge: 'HOT-SWAP',
    shortDesc: 'Formato compacto 80% Tenkeyless con switches mecánicos táctiles intercambiables y placa de aluminio.',
    specs: [
      'Switches mecánicos táctiles con vida útil de 50M pulsaciones',
      'Iluminación RGB configurable con 18 modos',
      'Keycaps PBT de doble inyección resistentes al desgaste',
      'Cable USB-C trenzado desmontable y Anti-Ghosting 100%',
    ],
  },
  {
    id: 'PRD-004',
    name: 'Kit Inalámbrico AURATEC Silent Office Pro',
    cat: 'Teclados',
    price: 580,
    stock: 30,
    badge: 'OFICINA & ESTUDIO',
    shortDesc: 'Combo de teclado de perfil bajo silencioso y mouse ergonómico con receptor USB único de 2.4GHz.',
    specs: [
      'Teclas de membrana silenciosa de respuesta suave',
      'Alcance inalámbrico estable de hasta 10 metros',
      'Batería de larga duración con modo ahorro inteligente',
      'Compatible con Windows, macOS y Linux sin drivers',
    ],
  },
  {
    id: 'PRD-005',
    name: 'Mouse Gamer AURATEC Pulse Pro 62g',
    cat: 'Mouse',
    price: 690,
    stock: 19,
    badge: 'ULTRALIGERO',
    shortDesc: 'Diseño ultraligero de 62 gramos con sensor óptico de 16,000 DPI y cable paracord flexible.',
    specs: [
      'Sensor óptico de alta precisión ajustable hasta 16,000 DPI',
      'Tasa de sondeo de 1000Hz (1ms de latencia)',
      '6 botones programables con switches Omron',
      'Deslizadores de PTFE 100% puro de baja fricción',
    ],
  },
  {
    id: 'PRD-006',
    name: 'Mouse Ergonómico Vertical AURATEC ErgoSense',
    cat: 'Mouse',
    price: 520,
    stock: 15,
    badge: 'ERGONOMÍA',
    shortDesc: 'Diseño vertical diseñado para reducir la fatiga de muñeca en jornadas prolongadas de trabajo.',
    specs: [
      'Ángulo ergonómico natural de 57 grados',
      'Conexión dual: Bluetooth 5.1 + Receptor USB 2.4GHz',
      'Niveles de DPI ajustables: 800 / 1200 / 1600 / 2400',
      'Batería interna recargable por USB-C',
    ],
  },
  {
    id: 'PRD-007',
    name: 'Audífonos AURATEC Sonic 7.1 Surround',
    cat: 'Audio',
    price: 890,
    stock: 12,
    badge: 'SONIDO ENVOLVENTE',
    shortDesc: 'Diadema gamer y profesional con drivers de 50mm, almohadillas de espuma viscoelástica y micrófono abatible.',
    specs: [
      'Drivers de neodimio de 50mm con sonido envolvente 7.1 virtual',
      'Micrófono omnidireccional con cancelación pasiva de ruido',
      'Control de volumen y silencio integrado en el cable',
      'Estructura ligera con diadema autoajustable',
    ],
  },
  {
    id: 'PRD-008',
    name: 'SSD NVMe M.2 AURATEC Turbo 1TB PCIe',
    cat: 'Componentes',
    price: 1320,
    stock: 16,
    badge: 'RENDIMIENTO EXTREMO',
    shortDesc: 'Unidad de estado sólido M.2 NVMe ideal para acelerar el arranque del sistema y carga de programas.',
    specs: [
      'Velocidad de lectura secuencial hasta 3,500 MB/s',
      'Velocidad de escritura secuencial hasta 3,000 MB/s',
      'Factor de forma M.2 2280 compatible con laptops y PC',
      'Disipador térmico de grafeno incluido',
    ],
  },
  {
    id: 'PRD-009',
    name: 'Kit Memoria RAM DDR4 16GB (2x8GB) 3200MHz',
    cat: 'Componentes',
    price: 940,
    stock: 20,
    badge: 'DUAL CHANNEL',
    shortDesc: 'Módulos de memoria de alto desempeño con disipador de aluminio para multitarea fluida y gaming.',
    specs: [
      'Capacidad total: 16GB en configuración Dual Channel',
      'Frecuencia: 3200MHz CL16 con soporte Intel XMP 2.0',
      'Disipador de calor de perfil bajo en acabado negro/dorado',
      'Probado al 100% en estabilidad bajo carga',
    ],
  },
];

const SLIDES = [
  {
    tag: '01 • IDENTIDAD CORPORATIVA',
    title: 'AURATEC: Tecnología y Soporte con Respaldo Profesional',
    subtitle: 'Quiénes somos y por qué existimos',
    body: 'AURATEC nace para resolver dos necesidades críticas en un solo lugar: equipamiento tecnológico confiable y soporte técnico especializado con diagnóstico claro y tiempos de respuesta rápidos.',
    bullets: [
      'Integración de tienda de hardware y taller de soporte técnico.',
      'Atención enfocada a estudiantes, profesionistas, gamers y PyMEs.',
      'Garantía directa y asesoría honesta sin costos ocultos.',
    ],
  },
  {
    tag: '02 • MISIÓN Y VISIÓN ESTRATÉGICA',
    title: 'Nuestro Rumbo como Empresa Tecnológica',
    subtitle: 'Compromiso presente y proyección futura',
    body: 'Buscamos democratizar el acceso a periféricos de calidad y mantenimiento preventivo profesional mediante procesos estandarizados y asistencia digital.',
    bullets: [
      'Misión: Optimizar el rendimiento de cada equipo con hardware y soporte confiable.',
      'Visión: Ser referentes regionales en innovación tecnológica y atención técnica.',
      'Valores: Precisión técnica, transparencia, innovación y rapidez.',
    ],
  },
  {
    tag: '03 • OFERTA COMERCIAL (PRODUCTOS)',
    title: '¿Qué Vendemos en AURATEC?',
    subtitle: 'Catálogo curado de alto desempeño',
    body: 'Seleccionamos periféricos y componentes que ofrecen la mejor relación costo-beneficio y durabilidad comprobada por nuestro equipo técnico.',
    bullets: [
      'Monitores IPS y Curvos (144Hz - 165Hz) para estudio, diseño y gaming.',
      'Teclados mecánicos Hot-Swap, combos inalámbricos y mouse ergonómicos.',
      'Actualizaciones clave: SSD NVMe de alta velocidad y memorias RAM Dual Channel.',
    ],
  },
  {
    tag: '04 • OFERTA DE SERVICIOS (SOPORTE)',
    title: '¿Qué Servicios Técnicos Ofrecemos?',
    subtitle: 'Mantenimiento preventivo, correctivo y actualización',
    body: 'Prolongamos la vida útil de laptops y computadoras de escritorio mediante protocolos técnicos certificados.',
    bullets: [
      'Limpieza interna profunda y cambio de pasta térmica de alta conductividad.',
      'Formateo, instalación de Windows/Linux, respaldo y eliminación de malware.',
      'Armado personalizado de PC y diagnóstico asistido por nuestro Asistente IA.',
    ],
  },
  {
    tag: '05 • PROCESO DE CREACIÓN — ETAPA 1 Y 2',
    title: 'Planeación Empresarial y Arquitectura UX/UI',
    subtitle: 'Cómo construimos la plataforma AURATEC',
    body: 'El desarrollo del ecosistema digital de AURATEC comenzó definiendo la identidad visual corporativa (negro carbón y dorado) y la experiencia de usuario.',
    bullets: [
      'Etapa 1: Análisis de necesidades del cliente y estructura organizacional de 5 áreas.',
      'Etapa 2: Diseño de interfaz intuitiva para navegador web y dispositivos Android.',
      'Integración de catálogo interactivo, cotizador y panel de soporte.',
    ],
  },
  {
    tag: '06 • PROCESO DE CREACIÓN — ETAPA 3 Y 4',
    title: 'Desarrollo Multiplataforma, Seguridad y Compilación',
    subtitle: 'Tecnología detrás de nuestra aplicación',
    body: 'Implementamos módulos interactivos completos y mecanismos modernos de validación de identidad para proteger el acceso de clientes y administradores.',
    bullets: [
      'Etapa 3: Inicio de sesión multimétodo (Contraseña, Huella 🫆, Facial y Código QR).',
      'Etapa 4: Pruebas funcionales, integración multimedia y compilación nativa APK.',
      'Escalabilidad lista para conectar pagos, inventario y seguimiento en tiempo real.',
    ],
  },
  {
    tag: '07 • EQUIPO DIRECTIVO Y TÉCNICO',
    title: 'Talento Multidisciplinario al Frente de AURATEC',
    subtitle: '5 especialistas coordinados por área',
    body: 'Cada división de AURATEC cuenta con un responsable enfocado en garantizar calidad desde la atención inicial hasta la entrega final.',
    bullets: [
      'Dirección General y Desarrollo de Software: Jesús Mateo Rubio Torresilla.',
      'Liderazgo de Hardware/Soporte, Gestión Comercial, Sistemas/Redes y Control de Calidad.',
      'Trabajo colaborativo con checklist de verificación en cada servicio.',
    ],
  },
  {
    tag: '08 • PROYECCIÓN Y CONTACTO',
    title: 'Listos para Impulsar tu Equipo Hoy Mismo',
    subtitle: 'Crecimiento, alianzas y atención directa',
    body: 'AURATEC continúa expandiendo su catálogo de periféricos propios y planes de mantenimiento preventivo para escuelas y oficinas.',
    bullets: [
      'Atención directa vía WhatsApp, correo corporativo y plataforma móvil.',
      'Acceso rápido mediante código QR oficial de AURATEC.',
      '¡Gracias por conocer AURATEC!',
    ],
  },
];

const YOUTUBE_VIDEOS = [
  {
    id: 'VID-1',
    category: 'MANTENIMIENTO PREVENTIVO',
    duration: '12:45',
    title: 'Mantenimiento Preventivo Completo y Cambio de Pasta Térmica',
    desc: 'Aprende cómo limpiamos internamente una laptop y PC de escritorio para reducir hasta 15°C en carga y evitar apagados por temperatura.',
    highlights: ['Limpieza de disipadores y ventiladores', 'Aplicación correcta de pasta térmica', 'Prueba de temperaturas antes y después'],
    url: 'https://www.youtube.com/watch?v=M7lc1UVf-VE',
  },
  {
    id: 'VID-2',
    category: 'GUÍA DE COMPRA',
    duration: '09:30',
    title: 'Guía Definitiva para Elegir Teclados Mecánicos y Monitores 165Hz',
    desc: 'Explicamos las diferencias entre paneles IPS y VA, tiempos de respuesta de 1ms y tipos de switches mecánicos según tu uso.',
    highlights: ['Switches lineales vs táctiles', 'Ventajas de 144Hz/165Hz en fluidez visual', 'Recomendaciones según presupuesto'],
    url: 'https://www.youtube.com/watch?v=aqz-KE-bpKQ',
  },
  {
    id: 'VID-3',
    category: 'OPTIMIZACIÓN Y UPGRADE',
    duration: '10:18',
    title: 'Cómo Revivir una Laptop Lenta con SSD NVMe y Memoria RAM',
    desc: 'Comparativa real de tiempos de arranque entre disco duro mecánico (HDD) y unidad SSD NVMe AURATEC Turbo.',
    highlights: ['Clonación e instalación limpia de sistema', 'Configuración Dual Channel en RAM', 'De 2 minutos a 11 segundos de arranque'],
    url: 'https://www.youtube.com/watch?v=ysz5S6PUM-U',
  },
];

const INITIAL_TICKETS = [
  {
    folio: 'AUR-1042',
    client: 'Carlos Mendoza',
    device: 'Laptop HP Pavilion 15',
    service: 'Mantenimiento preventivo y cambio de SSD',
    status: 'En pruebas de calidad',
    progress: 85,
    date: 'Hoy, 10:30 AM',
  },
  {
    folio: 'AUR-1041',
    client: 'Valeria Ortega',
    device: 'PC Escritorio Ryzen 5',
    service: 'Armado completo e instalación de Windows 11',
    status: 'Listo para entrega',
    progress: 100,
    date: 'Ayer, 05:15 PM',
  },
];

const FAQ_ITEMS = [
  {
    q: '¿Cuánto tiempo tarda un mantenimiento preventivo?',
    a: 'El mantenimiento preventivo estándar (limpieza interna profunda, cambio de pasta térmica y optimización básica) se entrega el mismo día, en un lapso de 3 a 5 horas.',
  },
  {
    q: '¿Los productos del catálogo cuentan con garantía?',
    a: 'Sí, todos los periféricos y componentes AURATEC cuentan con 12 meses de garantía directa contra defectos de fabricación.',
  },
  {
    q: '¿Realizan servicio técnico a domicilio?',
    a: 'Sí, contamos con cobertura a domicilio en Valle de Chalco y Zona Oriente para diagnósticos, instalación de periféricos y soporte en sitio.',
  },
  {
    q: '¿Cómo funciona el inicio de sesión con huella, rostro o QR?',
    a: 'Desde el botón "Iniciar Sesión" puedes validar tu identidad usando el lector biométrico de tu teléfono (huella o reconocimiento facial), tu código QR corporativo o usuario y contraseña.',
  },
];

const QUICK_AI_PROMPTS = [
  'Mi laptop se calienta y hace ruido',
  '¿Qué teclado mecánico me recomiendan?',
  'Mi PC tarda mucho en encender',
  'Quiero un monitor para estudio y gaming',
];

// ============================================================================
// COMPONENTE PRINCIPAL DE LA APLICACIÓN AURATEC
// ============================================================================

export default function App() {
  // Navegación principal
  const [activeTab, setActiveTab] = useState('Empresa');

  // Autenticación multimétodo y usuarios registrados
  const [authModalVisible, setAuthModalVisible] = useState(false);
  const [authMethod, setAuthMethod] = useState('pass'); // 'pass' | 'huella' | 'facial' | 'qr' | 'register'
  const [currentUser, setCurrentUser] = useState(null);
  const [loginUser, setLoginUser] = useState('');
  const [loginPass, setLoginPass] = useState('');
  const [regName, setRegName] = useState('');
  const [regEmail, setRegEmail] = useState('');
  const [regPass, setRegPass] = useState('');
  const [authLogs, setAuthLogs] = useState([]);

  // Catálogo y Carrito / Cotizador
  const [selectedCategory, setSelectedCategory] = useState('Todos');
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedProduct, setSelectedProduct] = useState(null);
  const [cart, setCart] = useState([]);
  const [cartModalVisible, setCartModalVisible] = useState(false);

  // Semblanza detalle modal
  const [selectedMember, setSelectedMember] = useState(null);

  // Soporte Técnico, Tickets y Asistente IA
  const [srvClientName, setSrvClientName] = useState('');
  const [srvDeviceModel, setSrvDeviceModel] = useState('');
  const [srvServiceType, setSrvServiceType] = useState('Mantenimiento preventivo y limpieza profunda');
  const [srvIssueDesc, setSrvIssueDesc] = useState('');
  const [tickets, setTickets] = useState(INITIAL_TICKETS);

  const [chatInput, setChatInput] = useState('');
  const [chatHistory, setChatHistory] = useState([
    {
      id: 'm-1',
      from: 'bot',
      text: '¡Hola! Soy el Asistente Técnico IA de AURATEC. Describe una falla de tu computadora (lentitud, temperatura, pantalla, encendido) o dime qué periférico buscas y te daré una recomendación precisa.',
    },
  ]);

  // Presentación Corporativa
  const [slideIndex, setSlideIndex] = useState(0);

  // Contacto y FAQ
  const [cntName, setCntName] = useState('');
  const [cntEmail, setCntEmail] = useState('');
  const [cntPhone, setCntPhone] = useState('');
  const [cntMessage, setCntMessage] = useState('');
  const [openFaqIdx, setOpenFaqIdx] = useState(0);

  // --------------------------------------------------------------------------
  // LÓGICA DE AUTENTICACIÓN MULTIMÉTODO
  // --------------------------------------------------------------------------
  const registerAccessEvent = (userLabel, methodLabel) => {
    const now = new Date();
    const timeStr = now.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
    setAuthLogs((prev) => [{ user: userLabel, method: methodLabel, time: timeStr }, ...prev.slice(0, 4)]);
  };

  const handlePasswordLogin = () => {
    if (!loginUser.trim() || !loginPass.trim()) {
      Alert.alert('Campos requeridos', 'Por favor ingresa tu usuario/correo y tu contraseña.');
      return;
    }
    const cleanUser = loginUser.trim();
    setCurrentUser({ name: cleanUser, method: 'Contraseña' });
    registerAccessEvent(cleanUser, 'Usuario y Contraseña');
    setAuthModalVisible(false);
    setLoginPass('');
    Alert.alert('Acceso concedido', `Bienvenido a AURATEC, ${cleanUser}.`);
  };

  const handleRegisterAccount = () => {
    if (!regName.trim() || !regEmail.trim() || !regPass.trim()) {
      Alert.alert('Datos incompletos', 'Completa tu nombre, correo y contraseña para crear tu cuenta.');
      return;
    }
    const cleanName = regName.trim();
    setCurrentUser({ name: cleanName, method: 'Cuenta Nueva' });
    registerAccessEvent(cleanName, 'Registro de Cuenta');
    setAuthModalVisible(false);
    setRegName('');
    setRegEmail('');
    setRegPass('');
    Alert.alert('Cuenta creada', `Tu perfil corporativo AURATEC ha sido activado para ${cleanName}.`);
  };

  const handleBiometricOrQrAuth = async (methodLabel) => {
    if ((methodLabel === 'Huella Digital' || methodLabel === 'Reconocimiento Facial') && LocalAuthentication) {
      try {
        const hasHardware = await LocalAuthentication.hasHardwareAsync();
        const isEnrolled = await LocalAuthentication.isEnrolledAsync();
        if (hasHardware && isEnrolled) {
          const result = await LocalAuthentication.authenticateAsync({
            promptMessage: `Validación AURATEC (${methodLabel})`,
            cancelLabel: 'Cancelar',
            fallbackLabel: 'Usar contraseña',
          });
          if (result.success) {
            const label = currentUser?.name || `Cliente (${methodLabel})`;
            setCurrentUser({ name: label, method: methodLabel });
            registerAccessEvent(label, methodLabel);
            setAuthModalVisible(false);
            Alert.alert('Identidad Verificada', `Acceso autorizado mediante ${methodLabel}.`);
          } else {
            Alert.alert('Validación cancelada', 'No se completó la lectura biométrica.');
          }
          return;
        }
      } catch (err) {
        // Continúa con validación simulada si el entorno no expone hardware biométrico nativo
      }
    }

    const fallbackName = `Usuario (${methodLabel})`;
    setCurrentUser({ name: fallbackName, method: methodLabel });
    registerAccessEvent(fallbackName, methodLabel);
    setAuthModalVisible(false);
    Alert.alert('Acceso Autorizado', `Sesión iniciada correctamente mediante ${methodLabel}.`);
  };

  const handleLogout = () => {
    setCurrentUser(null);
    setAuthModalVisible(false);
    Alert.alert('Sesión cerrada', 'Has salido de tu cuenta AURATEC de forma segura.');
  };

  // --------------------------------------------------------------------------
  // LÓGICA DE CATÁLOGO Y COTIZADOR / CARRITO
  // --------------------------------------------------------------------------
  const filteredProducts = useMemo(() => {
    return PRODUCTS.filter((item) => {
      const matchesCategory = selectedCategory === 'Todos' || item.cat === selectedCategory;
      const matchesSearch =
        item.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
        item.shortDesc.toLowerCase().includes(searchQuery.toLowerCase());
      return matchesCategory && matchesSearch;
    });
  }, [selectedCategory, searchQuery]);

  const addToCart = (product) => {
    setCart((prev) => {
      const existing = prev.find((item) => item.id === product.id);
      if (existing) {
        return prev.map((item) => (item.id === product.id ? { ...item, qty: item.qty + 1 } : item));
      }
      return [...prev, { ...product, qty: 1 }];
    });
    Alert.alert('Agregado al cotizador', `${product.name} se añadió a tu lista de compra/cotización.`);
  };

  const updateCartQty = (productId, delta) => {
    setCart((prev) =>
      prev
        .map((item) => (item.id === productId ? { ...item, qty: item.qty + delta } : item))
        .filter((item) => item.qty > 0)
    );
  };

  const cartCount = cart.reduce((acc, item) => acc + item.qty, 0);
  const cartSubtotal = cart.reduce((acc, item) => acc + item.price * item.qty, 0);
  const cartIva = Math.round(cartSubtotal * 0.16);
  const cartTotal = cartSubtotal + cartIva;

  const confirmQuoteOrder = () => {
    if (cart.length === 0) return;
    const folio = `COT-${Math.floor(1000 + Math.random() * 9000)}`;
    setCart([]);
    setCartModalVisible(false);
    Alert.alert(
      'Cotización Generada',
      `Folio: ${folio}\nTotal estimado (con IVA): $${cartTotal.toLocaleString()} MXN.\nUn asesor de AURATEC dará seguimiento inmediato.`
    );
  };

  // --------------------------------------------------------------------------
  // LÓGICA DE SOPORTE TÉCNICO Y ASISTENTE IA
  // --------------------------------------------------------------------------
  const handleCreateServiceTicket = () => {
    if (!srvClientName.trim() || !srvDeviceModel.trim()) {
      Alert.alert('Datos faltantes', 'Ingresa tu nombre y el modelo de tu equipo para generar la orden.');
      return;
    }
    const newFolio = `AUR-${Math.floor(1043 + Math.random() * 8900)}`;
    const newTicket = {
      folio: newFolio,
      client: srvClientName.trim(),
      device: srvDeviceModel.trim(),
      service: srvServiceType,
      status: 'Orden recibida • En diagnóstico',
      progress: 25,
      date: 'Recién registrado',
    };
    setTickets([newTicket, ...tickets]);
    setSrvClientName('');
    setSrvDeviceModel('');
    setSrvIssueDesc('');
    Alert.alert(
      'Servicio Agendado',
      `Tu orden ${newFolio} ha sido registrada.\nEquipo: ${newTicket.device}\nServicio: ${newTicket.service}`
    );
  };

  const generateAiResponse = (promptText) => {
    const q = promptText.toLowerCase();
    if (q.includes('calienta') || q.includes('ruido') || q.includes('temperatura') || q.includes('apaga')) {
      return 'Pre-diagnóstico Térmico: El sobrecalentamiento y ruido en ventiladores indican obstrucción por polvo en los disipadores y pasta térmica reseca. Recomendación AURATEC: Mantenimiento preventivo profundo con cambio de pasta térmica de alta conductividad.';
    }
    if (q.includes('lenta') || q.includes('tarda') || q.includes('encender') || q.includes('disco')) {
      return 'Pre-diagnóstico de Almacenamiento: Si tu equipo tarda más de 40 segundos en iniciar, probablemente usa un disco duro mecánico (HDD) o tiene poca RAM. Recomendación AURATEC: Instalar nuestro SSD NVMe Turbo 1TB ($1,320 MXN) y ampliar RAM a 16GB Dual Channel ($940 MXN).';
    }
    if (q.includes('teclado') || q.includes('escribir') || q.includes('switch')) {
      return 'Recomendación de Periféricos: Para estudio intensivo y gaming te sugerimos el Teclado Mecánico AURATEC K87 RGB ($1,150 MXN) con switches táctiles intercambiables. Si buscas silencio absoluto en oficina, elige el Kit Inalámbrico Silent Office Pro ($580 MXN).';
    }
    if (q.includes('monitor') || q.includes('pantalla') || q.includes('hz')) {
      return 'Recomendación Visual: El Monitor AURATEC Vision 24" 165Hz IPS ($3,490 MXN) ofrece respuesta de 1ms y fluidez superior. Para edición y multitarea amplia, te conviene el Monitor Curvo Horizon 27" QHD 2K ($4,890 MXN).';
    }
    if (q.includes('mouse') || q.includes('muñeca') || q.includes('dpi')) {
      return 'Recomendación de Control: Para precisión y ligereza elige el Mouse Pulse Pro 62g ($690 MXN). Si trabajas muchas horas y quieres cuidar tu muñeca, el Mouse Ergonómico Vertical ErgoSense ($520 MXN) es la mejor opción.';
    }
    if (q.includes('video') || q.includes('no da imagen') || q.includes('pitidos')) {
      return 'Pre-diagnóstico Crítico: Cuando un equipo enciende pero no da video, suele deberse a módulos de memoria RAM desajustados, falla de fuente o chip gráfico. Te sugerimos agendar una revisión en taller en el formulario de arriba.';
    }
    return 'Entendido. Para darte una solución exacta, dime si tu consulta es sobre una falla física/sistema de tu computadora o si buscas recomendación de monitores, teclados, mouse o componentes SSD/RAM.';
  };

  const handleSendChat = (customPrompt) => {
    const textToSend = (customPrompt || chatInput).trim();
    if (!textToSend) return;
    const userEntry = { id: `u-${Date.now()}`, from: 'user', text: textToSend };
    const botEntry = { id: `b-${Date.now() + 1}`, from: 'bot', text: generateAiResponse(textToSend) };
    setChatHistory((prev) => [...prev, userEntry, botEntry]);
    if (!customPrompt) setChatInput('');
  };

  // --------------------------------------------------------------------------
  // LÓGICA DE CONTACTO
  // --------------------------------------------------------------------------
  const handleSendContact = () => {
    if (!cntName.trim() || !cntEmail.trim() || !cntMessage.trim()) {
      Alert.alert('Campos incompletos', 'Por favor completa tu nombre, correo electrónico y mensaje.');
      return;
    }
    Alert.alert(
      'Mensaje Enviado',
      `Gracias ${cntName.trim()}, el equipo de AURATEC responderá pronto a ${cntEmail.trim()}.`
    );
    setCntName('');
    setCntEmail('');
    setCntPhone('');
    setCntMessage('');
  };

  // ==========================================================================
  // RENDERIZADO DE INTERFAZ
  // ==========================================================================
  return (
    <SafeAreaView style={styles.safeArea}>
      <StatusBar barStyle="light-content" backgroundColor="#0a0b0e" />

      {/* ENCABEZADO CORPORATIVO FIJO */}
      <View style={styles.header}>
        <View style={styles.brandContainer}>
          <Image source={require('./assets/Logo-auratec.jpeg')} style={styles.headerLogo} />
          <View>
            <Text style={styles.brandTitle}>
              AURA<Text style={styles.goldText}>TEC</Text>
            </Text>
            <Text style={styles.brandSub}>HARDWARE & SOPORTE</Text>
          </View>
        </View>

        <View style={styles.headerActions}>
          <TouchableOpacity style={styles.cartHeaderBtn} onPress={() => setCartModalVisible(true)}>
            <Text style={styles.cartHeaderText}>🛒 {cartCount}</Text>
          </TouchableOpacity>

          <TouchableOpacity style={styles.authHeaderBtn} onPress={() => setAuthModalVisible(true)}>
            <Text style={styles.authHeaderText} numberOfLines={1}>
              {currentUser ? `✓ ${currentUser.name}` : 'Iniciar Sesión'}
            </Text>
          </TouchableOpacity>
        </View>
      </View>

      {/* BARRA DE NAVEGACIÓN POR PESTAÑAS */}
      <View style={styles.navBarWrapper}>
        <ScrollView horizontal showsHorizontalScrollIndicator={false} contentContainerStyle={styles.navBarContent}>
          {['Empresa', 'Productos', 'Soporte & IA', 'Videos', 'Presentación', 'Contacto'].map((tabName) => {
            const isActive = activeTab === tabName;
            return (
              <TouchableOpacity
                key={tabName}
                style={[styles.navTab, isActive && styles.navTabActive]}
                onPress={() => setActiveTab(tabName)}
              >
                <Text style={[styles.navTabText, isActive && styles.navTabTextActive]}>{tabName}</Text>
              </TouchableOpacity>
            );
          })}
        </ScrollView>
      </View>

      {/* CONTENIDO PRINCIPAL POR SECCIÓN */}
      <ScrollView contentContainerStyle={styles.mainScroll}>
        {/* ================================================================ */}
        {/* SECCIÓN 1: EMPRESA (PORTADA, MISIÓN, VISIÓN, QUÉ OFRECEMOS, EQUIPO) */}
        {/* ================================================================ */}
        {activeTab === 'Empresa' && (
          <View style={styles.sectionGap}>
            {/* Hero Banner */}
            <View style={styles.heroCard}>
              <Image source={require('./assets/Logo-auratec.jpeg')} style={styles.heroImage} resizeMode="contain" />
              <View style={styles.badgePill}>
                <Text style={styles.badgePillText}>{COMPANY_INFO.tagline}</Text>
              </View>
              <Text style={styles.heroTitle}>{COMPANY_INFO.slogan}</Text>
              <Text style={styles.mutedParagraph}>
                En AURATEC integramos la comercialización de periféricos y componentes de cómputo de alto nivel con un departamento especializado en mantenimiento preventivo, correctivo y diagnóstico asistido por IA.
              </Text>

              <View style={styles.heroBtnRow}>
                <TouchableOpacity style={styles.primaryBtn} onPress={() => setActiveTab('Productos')}>
                  <Text style={styles.primaryBtnText}>Explorar Productos</Text>
                </TouchableOpacity>
                <TouchableOpacity style={styles.outlineBtn} onPress={() => setActiveTab('Presentación')}>
                  <Text style={styles.outlineBtnText}>Presentación Corporativa</Text>
                </TouchableOpacity>
              </View>
            </View>

            {/* Indicadores Clave */}
            <View style={styles.metricsGrid}>
              {COMPANY_INFO.metrics.map((m, idx) => (
                <View key={idx} style={styles.metricBox}>
                  <Text style={styles.metricValue}>{m.value}</Text>
                  <Text style={styles.metricLabel}>{m.label}</Text>
                </View>
              ))}
            </View>

            {/* Misión y Visión */}
            <View style={styles.goldCard}>
              <Text style={styles.goldSectionTitle}>Misión Corporativa</Text>
              <Text style={styles.bodyParagraph}>{COMPANY_INFO.mission}</Text>
            </View>

            <View style={styles.goldCard}>
              <Text style={styles.goldSectionTitle}>Visión Estratégica</Text>
              <Text style={styles.bodyParagraph}>{COMPANY_INFO.vision}</Text>
            </View>

            {/* Qué vendemos y qué ofrecemos */}
            <View style={styles.card}>
              <Text style={styles.goldSectionTitle}>¿Qué Ofrecemos como Empresa?</Text>
              <Text style={styles.mutedSmall}>
                Soluciones integrales divididas en cuatro pilares comerciales y técnicos:
              </Text>
              <View style={{ marginTop: 10, gap: 10 }}>
                {COMPANY_INFO.offerings.map((item) => (
                  <View key={item.code} style={styles.offeringRow}>
                    <View style={styles.offeringCodeBox}>
                      <Text style={styles.offeringCodeText}>{item.code}</Text>
                    </View>
                    <View style={{ flex: 1 }}>
                      <Text style={styles.itemTitle}>{item.title}</Text>
                      <Text style={styles.mutedSmall}>{item.desc}</Text>
                    </View>
                  </View>
                ))}
              </View>
            </View>

            {/* Valores Empresariales */}
            <View style={styles.card}>
              <Text style={styles.goldSectionTitle}>Nuestros Valores</Text>
              <View style={{ gap: 10, marginTop: 6 }}>
                {COMPANY_INFO.values.map((val, idx) => (
                  <View key={idx} style={styles.valueItem}>
                    <Text style={styles.itemTitle}>◆ {val.title}</Text>
                    <Text style={styles.mutedSmall}>{val.desc}</Text>
                  </View>
                ))}
              </View>
            </View>

            {/* Semblanzas del Equipo Directivo y Técnico (5 integrantes con foto) */}
            <View style={{ marginTop: 4 }}>
              <Text style={styles.pageTitle}>Equipo Directivo y Técnico</Text>
              <Text style={styles.mutedSmall}>
                Toca cualquier integrante para ver su ficha completa, habilidades y responsabilidades en AURATEC.
              </Text>
            </View>

            {TEAM_MEMBERS.map((member) => (
              <TouchableOpacity
                key={member.id}
                style={styles.memberCard}
                activeOpacity={0.85}
                onPress={() => setSelectedMember(member)}
              >
                <Image source={member.photo} style={styles.memberAvatar} />
                <View style={{ flex: 1 }}>
                  <Text style={styles.memberAreaTag}>{member.area.toUpperCase()}</Text>
                  <Text style={styles.itemTitle}>{member.name}</Text>
                  <Text style={styles.memberRole}>{member.role}</Text>
                  <Text style={styles.mutedSmall} numberOfLines={3}>
                    {member.bio}
                  </Text>
                  <Text style={styles.linkHint}>Ver semblanza completa →</Text>
                </View>
              </TouchableOpacity>
            ))}
          </View>
        )}

        {/* ================================================================ */}
        {/* SECCIÓN 2: PRODUCTOS DE VENTA Y COTIZADOR                        */}
        {/* ================================================================ */}
        {activeTab === 'Productos' && (
          <View style={styles.sectionGap}>
            <View style={styles.rowBetween}>
              <View style={{ flex: 1 }}>
                <Text style={styles.pageTitle}>Catálogo AURATEC</Text>
                <Text style={styles.mutedSmall}>Periféricos y hardware con garantía directa de 12 meses.</Text>
              </View>
              <TouchableOpacity style={styles.outlineBtn} onPress={() => setCartModalVisible(true)}>
                <Text style={styles.outlineBtnText}>Cotizador ({cartCount})</Text>
              </TouchableOpacity>
            </View>

            {/* Buscador */}
            <TextInput
              style={styles.input}
              placeholder="Buscar monitor, teclado mecánico, mouse, SSD..."
              placeholderTextColor="#6b7280"
              value={searchQuery}
              onChangeText={setSearchQuery}
            />

            {/* Filtro de categorías */}
            <ScrollView horizontal showsHorizontalScrollIndicator={false} contentContainerStyle={{ gap: 8 }}>
              {PRODUCT_CATEGORIES.map((cat) => {
                const active = selectedCategory === cat;
                return (
                  <TouchableOpacity
                    key={cat}
                    style={[styles.filterChip, active && styles.filterChipActive]}
                    onPress={() => setSelectedCategory(cat)}
                  >
                    <Text style={[styles.filterChipText, active && styles.filterChipTextActive]}>{cat}</Text>
                  </TouchableOpacity>
                );
              })}
            </ScrollView>

            {/* Lista de productos */}
            {filteredProducts.map((prod) => (
              <View key={prod.id} style={styles.card}>
                <View style={styles.rowBetween}>
                  <Text style={styles.memberAreaTag}>
                    {prod.cat.toUpperCase()} • {prod.id}
                  </Text>
                  <View style={styles.badgePillSmall}>
                    <Text style={styles.badgePillText}>{prod.badge}</Text>
                  </View>
                </View>

                <Text style={[styles.itemTitle, { fontSize: 16, marginTop: 4 }]}>{prod.name}</Text>
                <Text style={styles.mutedSmall}>{prod.shortDesc}</Text>

                <View style={[styles.rowBetween, { marginTop: 8 }]}>
                  <Text style={styles.priceTag}>${prod.price.toLocaleString()} MXN</Text>
                  <Text style={styles.stockText}>Disponibles: {prod.stock} pzas</Text>
                </View>

                <View style={styles.productBtnRow}>
                  <TouchableOpacity
                    style={[styles.outlineBtn, { flex: 1 }]}
                    onPress={() => setSelectedProduct(prod)}
                  >
                    <Text style={styles.outlineBtnText}>Ficha Técnica</Text>
                  </TouchableOpacity>
                  <TouchableOpacity
                    style={[styles.primaryBtn, { flex: 1 }]}
                    onPress={() => addToCart(prod)}
                  >
                    <Text style={styles.primaryBtnText}>+ Agregar</Text>
                  </TouchableOpacity>
                </View>
              </View>
            ))}
          </View>
        )}

        {/* ================================================================ */}
        {/* SECCIÓN 3: SOPORTE TÉCNICO, ÓRDENES Y ASISTENTE IA               */}
        {/* ================================================================ */}
        {activeTab === 'Soporte & IA' && (
          <View style={styles.sectionGap}>
            <Text style={styles.pageTitle}>Soporte Técnico & Asistente IA</Text>
            <Text style={styles.mutedSmall}>
              Consulta nuestro diagnóstico inteligente o genera una orden de servicio técnico.
            </Text>

            {/* Asistente IA Interactivo */}
            <View style={styles.goldCard}>
              <Text style={styles.goldSectionTitle}>Asistente IA de Pre-Diagnóstico</Text>
              <Text style={styles.mutedSmall}>Consultas rápidas:</Text>
              <ScrollView
                horizontal
                showsHorizontalScrollIndicator={false}
                contentContainerStyle={{ gap: 8, marginVertical: 8 }}
              >
                {QUICK_AI_PROMPTS.map((qp, idx) => (
                  <TouchableOpacity
                    key={idx}
                    style={styles.quickPromptChip}
                    onPress={() => handleSendChat(qp)}
                  >
                    <Text style={styles.quickPromptText}>{qp}</Text>
                  </TouchableOpacity>
                ))}
              </ScrollView>

              <View style={styles.chatContainer}>
                {chatHistory.map((msg) => (
                  <View
                    key={msg.id}
                    style={[styles.chatBubble, msg.from === 'user' ? styles.chatUser : styles.chatBot]}
                  >
                    <Text style={msg.from === 'user' ? styles.chatUserText : styles.chatBotText}>
                      {msg.text}
                    </Text>
                  </View>
                ))}
              </View>

              <TextInput
                style={styles.input}
                placeholder="Escribe tu falla o qué periférico buscas..."
                placeholderTextColor="#6b7280"
                value={chatInput}
                onChangeText={setChatInput}
              />
              <TouchableOpacity style={styles.primaryBtn} onPress={() => handleSendChat()}>
                <Text style={styles.primaryBtnText}>Enviar Consulta al Asistente</Text>
              </TouchableOpacity>
            </View>

            {/* Formulario de Orden de Servicio */}
            <View style={styles.card}>
              <Text style={styles.goldSectionTitle}>Agendar Mantenimiento o Reparación</Text>

              <Text style={styles.fieldLabel}>Nombre del Cliente</Text>
              <TextInput
                style={styles.input}
                placeholder="Ej. Jesús Mateo Rubio"
                placeholderTextColor="#6b7280"
                value={srvClientName}
                onChangeText={setSrvClientName}
              />

              <Text style={styles.fieldLabel}>Equipo / Modelo</Text>
              <TextInput
                style={styles.input}
                placeholder="Ej. Laptop Lenovo IdeaPad / PC Gamer"
                placeholderTextColor="#6b7280"
                value={srvDeviceModel}
                onChangeText={setSrvDeviceModel}
              />

              <Text style={styles.fieldLabel}>Tipo de Servicio</Text>
              <View style={{ gap: 6, marginVertical: 6 }}>
                {[
                  'Mantenimiento preventivo y limpieza profunda',
                  'Formateo e instalación de Windows / Linux',
                  'Actualización de SSD NVMe / Memoria RAM',
                  'Diagnóstico de falla de encendido o video',
                ].map((opt) => (
                  <TouchableOpacity
                    key={opt}
                    style={[styles.radioOption, srvServiceType === opt && styles.radioOptionActive]}
                    onPress={() => setSrvServiceType(opt)}
                  >
                    <Text style={styles.radioText}>
                      {srvServiceType === opt ? '◉ ' : '○ '}
                      {opt}
                    </Text>
                  </TouchableOpacity>
                ))}
              </View>

              <Text style={styles.fieldLabel}>Detalles adicionales</Text>
              <TextInput
                style={[styles.input, { height: 74, textAlignVertical: 'top' }]}
                multiline
                placeholder="Describe síntomas, ruidos o programas que necesitas respaldar..."
                placeholderTextColor="#6b7280"
                value={srvIssueDesc}
                onChangeText={setSrvIssueDesc}
              />

              <TouchableOpacity style={styles.primaryBtn} onPress={handleCreateServiceTicket}>
                <Text style={styles.primaryBtnText}>Registrar Orden de Soporte</Text>
              </TouchableOpacity>
            </View>

            {/* Seguimiento de Órdenes */}
            <View style={styles.card}>
              <Text style={styles.goldSectionTitle}>Seguimiento de Órdenes Activas</Text>
              {tickets.map((tk) => (
                <View key={tk.folio} style={styles.ticketBox}>
                  <View style={styles.rowBetween}>
                    <Text style={styles.ticketFolio}>{tk.folio}</Text>
                    <Text style={styles.mutedSmall}>{tk.date}</Text>
                  </View>
                  <Text style={styles.itemTitle}>
                    {tk.client} — {tk.device}
                  </Text>
                  <Text style={styles.mutedSmall}>{tk.service}</Text>
                  <Text style={styles.ticketStatus}>Estado: {tk.status} ({tk.progress}%)</Text>
                  <View style={styles.progressBarBg}>
                    <View style={[styles.progressBarFill, { width: `${tk.progress}%` }]} />
                  </View>
                </View>
              ))}
            </View>
          </View>
        )}

        {/* ================================================================ */}
        {/* SECCIÓN 4: VIDEOS DE YOUTUBE                                     */}
        {/* ================================================================ */}
        {activeTab === 'Videos' && (
          <View style={styles.sectionGap}>
            <Text style={styles.pageTitle}>Canal Técnico en YouTube</Text>
            <Text style={styles.mutedSmall}>
              Demostraciones de mantenimiento preventivo, armado de equipos y guías de periféricos AURATEC.
            </Text>

            {YOUTUBE_VIDEOS.map((vid) => (
              <View key={vid.id} style={styles.card}>
                <View style={styles.rowBetween}>
                  <Text style={styles.memberAreaTag}>{vid.category}</Text>
                  <Text style={styles.durationTag}>⏱ {vid.duration}</Text>
                </View>
                <Text style={[styles.itemTitle, { fontSize: 16, marginTop: 4 }]}>{vid.title}</Text>
                <Text style={styles.mutedSmall}>{vid.desc}</Text>

                <View style={styles.highlightBox}>
                  {vid.highlights.map((h, i) => (
                    <Text key={i} style={styles.highlightText}>
                      ✓ {h}
                    </Text>
                  ))}
                </View>

                <TouchableOpacity
                  style={[styles.primaryBtn, { marginTop: 8 }]}
                  onPress={() => Linking.openURL(vid.url)}
                >
                  <Text style={styles.primaryBtnText}>▶ Reproducir en YouTube</Text>
                </TouchableOpacity>
              </View>
            ))}
          </View>
        )}

        {/* ================================================================ */}
        {/* SECCIÓN 5: PRESENTACIÓN CORPORATIVA Y PROCESO DE CREACIÓN        */}
        {/* ================================================================ */}
        {activeTab === 'Presentación' && (
          <View style={styles.sectionGap}>
            <Text style={styles.pageTitle}>Presentación Ejecutiva AURATEC</Text>
            <Text style={styles.mutedSmall}>
              Modelo de negocio, oferta comercial, soporte y síntesis de nuestras etapas de creación.
            </Text>

            <View style={styles.slideCard}>
              <View style={styles.rowBetween}>
                <View style={styles.badgePillSmall}>
                  <Text style={styles.badgePillText}>{SLIDES[slideIndex].tag}</Text>
                </View>
                <Text style={styles.slideCounter}>
                  {slideIndex + 1} / {SLIDES.length}
                </Text>
              </View>

              <Text style={styles.slideTitle}>{SLIDES[slideIndex].title}</Text>
              <Text style={styles.slideSubtitle}>{SLIDES[slideIndex].subtitle}</Text>
              <Text style={styles.bodyParagraph}>{SLIDES[slideIndex].body}</Text>

              <View style={styles.slideBulletsBox}>
                {SLIDES[slideIndex].bullets.map((b, idx) => (
                  <Text key={idx} style={styles.slideBulletItem}>
                    • {b}
                  </Text>
                ))}
              </View>

              {/* Indicadores de progreso de diapositiva */}
              <View style={styles.dotsRow}>
                {SLIDES.map((_, i) => (
                  <TouchableOpacity
                    key={i}
                    style={[styles.dot, i === slideIndex && styles.dotActive]}
                    onPress={() => setSlideIndex(i)}
                  />
                ))}
              </View>

              <View style={styles.slideControlsRow}>
                <TouchableOpacity
                  style={[styles.outlineBtn, { flex: 1 }]}
                  onPress={() => setSlideIndex((slideIndex - 1 + SLIDES.length) % SLIDES.length)}
                >
                  <Text style={styles.outlineBtnText}>← Anterior</Text>
                </TouchableOpacity>
                <TouchableOpacity
                  style={[styles.primaryBtn, { flex: 1 }]}
                  onPress={() => setSlideIndex((slideIndex + 1) % SLIDES.length)}
                >
                  <Text style={styles.primaryBtnText}>Siguiente →</Text>
                </TouchableOpacity>
              </View>
            </View>
          </View>
        )}

        {/* ================================================================ */}
        {/* SECCIÓN 6: CONTACTO, QR CORPORATIVO Y PREGUNTAS FRECUENTES       */}
        {/* ================================================================ */}
        {activeTab === 'Contacto' && (
          <View style={styles.sectionGap}>
            <Text style={styles.pageTitle}>Contacto y Atención Directa</Text>
            <Text style={styles.mutedSmall}>
              Solicita cotizaciones empresariales, soporte técnico o escanea nuestro código QR oficial.
            </Text>

            <View style={styles.goldCard}>
              <Text style={styles.goldSectionTitle}>Canales Oficiales AURATEC</Text>
              <Text style={styles.bodyParagraph}>• Correo Comercial: {COMPANY_INFO.contact.email}</Text>
              <Text style={styles.bodyParagraph}>• Correo Soporte: {COMPANY_INFO.contact.supportEmail}</Text>
              <Text style={styles.bodyParagraph}>• Teléfono / WhatsApp: {COMPANY_INFO.contact.phone}</Text>
              <Text style={styles.bodyParagraph}>• Horario: {COMPANY_INFO.contact.hours}</Text>
              <Text style={styles.bodyParagraph}>• Ubicación: {COMPANY_INFO.contact.location}</Text>

              <TouchableOpacity
                style={[styles.outlineBtn, { marginTop: 10 }]}
                onPress={() => Linking.openURL(COMPANY_INFO.contact.whatsapp)}
              >
                <Text style={styles.outlineBtnText}>Abrir Chat Directo en WhatsApp</Text>
              </TouchableOpacity>

              <View style={styles.qrCardBox}>
                <Text style={styles.memberAreaTag}>CÓDIGO QR DE ACCESO Y CONTACTO</Text>
                <Image source={require('./assets/qr-auratec.jpeg')} style={styles.qrImage} />
                <Text style={styles.mutedSmall}>Escanea para compartir o validar credenciales AURATEC</Text>
              </View>
            </View>

            {/* Formulario de Contacto */}
            <View style={styles.card}>
              <Text style={styles.goldSectionTitle}>Envíanos un Mensaje</Text>
              <Text style={styles.fieldLabel}>Nombre completo</Text>
              <TextInput
                style={styles.input}
                placeholder="Tu nombre"
                placeholderTextColor="#6b7280"
                value={cntName}
                onChangeText={setCntName}
              />
              <Text style={styles.fieldLabel}>Correo electrónico</Text>
              <TextInput
                style={styles.input}
                placeholder="correo@ejemplo.com"
                placeholderTextColor="#6b7280"
                keyboardType="email-address"
                value={cntEmail}
                onChangeText={setCntEmail}
              />
              <Text style={styles.fieldLabel}>Teléfono (opcional)</Text>
              <TextInput
                style={styles.input}
                placeholder="55 0000 0000"
                placeholderTextColor="#6b7280"
                keyboardType="phone-pad"
                value={cntPhone}
                onChangeText={setCntPhone}
              />
              <Text style={styles.fieldLabel}>Consulta o Cotización</Text>
              <TextInput
                style={[styles.input, { height: 80, textAlignVertical: 'top' }]}
                multiline
                placeholder="Escribe los productos o servicios que necesitas..."
                placeholderTextColor="#6b7280"
                value={cntMessage}
                onChangeText={setCntMessage}
              />
              <TouchableOpacity style={styles.primaryBtn} onPress={handleSendContact}>
                <Text style={styles.primaryBtnText}>Enviar Mensaje</Text>
              </TouchableOpacity>
            </View>

            {/* Preguntas Frecuentes */}
            <View style={styles.card}>
              <Text style={styles.goldSectionTitle}>Preguntas Frecuentes (FAQ)</Text>
              {FAQ_ITEMS.map((faq, idx) => {
                const isOpen = openFaqIdx === idx;
                return (
                  <TouchableOpacity
                    key={idx}
                    style={styles.faqBox}
                    onPress={() => setOpenFaqIdx(isOpen ? -1 : idx)}
                  >
                    <Text style={styles.itemTitle}>
                      {isOpen ? '▼ ' : '▶ '}
                      {faq.q}
                    </Text>
                    {isOpen && <Text style={[styles.mutedSmall, { marginTop: 6 }]}>{faq.a}</Text>}
                  </TouchableOpacity>
                );
              })}
            </View>
          </View>
        )}
      </ScrollView>

      {/* ==================================================================== */}
      {/* MODAL 1: INICIO DE SESIÓN MULTIMÉTODO (CLAVE, HUELLA, FACIAL, QR)    */}
      {/* ==================================================================== */}
      <Modal visible={authModalVisible} transparent animationType="slide">
        <View style={styles.modalBackdrop}>
          <View style={styles.modalCard}>
            <View style={styles.rowBetween}>
              <Text style={styles.goldSectionTitle}>Acceso Corporativo AURATEC</Text>
              <TouchableOpacity onPress={() => setAuthModalVisible(false)}>
                <Text style={styles.closeIcon}>✕</Text>
              </TouchableOpacity>
            </View>

            {currentUser ? (
              <View style={{ gap: 10 }}>
                <View style={styles.bioPanel}>
                  <Text style={styles.memberAreaTag}>SESIÓN ACTIVA</Text>
                  <Text style={[styles.itemTitle, { fontSize: 17 }]}>{currentUser.name}</Text>
                  <Text style={styles.mutedSmall}>Método de validación: {currentUser.method}</Text>
                </View>

                {authLogs.length > 0 && (
                  <View style={styles.card}>
                    <Text style={styles.fieldLabel}>Historial reciente de accesos:</Text>
                    {authLogs.map((log, idx) => (
                      <Text key={idx} style={styles.mutedSmall}>
                        • {log.time} — {log.user} ({log.method})
                      </Text>
                    ))}
                  </View>
                )}

                <TouchableOpacity style={styles.dangerBtn} onPress={handleLogout}>
                  <Text style={styles.dangerBtnText}>Cerrar Sesión</Text>
                </TouchableOpacity>
              </View>
            ) : (
              <>
                <Text style={styles.mutedSmall}>Elige tu método de autenticación:</Text>

                {/* Selector de 5 pestañas de acceso */}
                <View style={styles.authMethodRow}>
                  {[
                    { id: 'pass', label: 'Clave' },
                    { id: 'huella', label: 'Huella 🫆' },
                    { id: 'facial', label: 'Facial' },
                    { id: 'qr', label: 'QR' },
                    { id: 'register', label: 'Registro' },
                  ].map((m) => (
                    <TouchableOpacity
                      key={m.id}
                      style={[styles.authMethodBtn, authMethod === m.id && styles.authMethodBtnActive]}
                      onPress={() => setAuthMethod(m.id)}
                    >
                      <Text
                        style={[
                          styles.authMethodText,
                          authMethod === m.id && styles.authMethodTextActive,
                        ]}
                      >
                        {m.label}
                      </Text>
                    </TouchableOpacity>
                  ))}
                </View>

                {/* Método 1: Usuario y Contraseña */}
                {authMethod === 'pass' && (
                  <View>
                    <Text style={styles.fieldLabel}>Usuario o Correo</Text>
                    <TextInput
                      style={styles.input}
                      placeholder="admin@auratec.mx"
                      placeholderTextColor="#6b7280"
                      value={loginUser}
                      onChangeText={setLoginUser}
                    />
                    <Text style={styles.fieldLabel}>Contraseña</Text>
                    <TextInput
                      style={styles.input}
                      placeholder="••••••••"
                      placeholderTextColor="#6b7280"
                      secureTextEntry
                      value={loginPass}
                      onChangeText={setLoginPass}
                    />
                    <TouchableOpacity style={styles.primaryBtn} onPress={handlePasswordLogin}>
                      <Text style={styles.primaryBtnText}>Entrar con Contraseña</Text>
                    </TouchableOpacity>
                  </View>
                )}

                {/* Método 2: Huella Digital */}
                {authMethod === 'huella' && (
                  <View style={styles.bioPanel}>
                    <Text style={styles.bioEmoji}>🫆</Text>
                    <Text style={styles.itemTitle}>Autenticación por Huella Digital</Text>
                    <Text style={[styles.mutedSmall, { textAlign: 'center', marginVertical: 8 }]}>
                      Coloca tu dedo en el sensor biométrico del dispositivo para validar tu identidad corporativa.
                    </Text>
                    <TouchableOpacity
                      style={styles.primaryBtn}
                      onPress={() => handleBiometricOrQrAuth('Huella Digital')}
                    >
                      <Text style={styles.primaryBtnText}>Escanear Huella Ahora</Text>
                    </TouchableOpacity>
                  </View>
                )}

                {/* Método 3: Reconocimiento Facial */}
                {authMethod === 'facial' && (
                  <View style={styles.bioPanel}>
                    <Text style={styles.bioEmoji}>👤</Text>
                    <Text style={styles.itemTitle}>Reconocimiento Facial</Text>
                    <Text style={[styles.mutedSmall, { textAlign: 'center', marginVertical: 8 }]}>
                      Mantén tu rostro centrado frente a la cámara frontal para verificar tus credenciales.
                    </Text>
                    <TouchableOpacity
                      style={styles.primaryBtn}
                      onPress={() => handleBiometricOrQrAuth('Reconocimiento Facial')}
                    >
                      <Text style={styles.primaryBtnText}>Iniciar Escaneo Facial</Text>
                    </TouchableOpacity>
                  </View>
                )}

                {/* Método 4: Código QR */}
                {authMethod === 'qr' && (
                  <View style={styles.bioPanel}>
                    <Text style={styles.itemTitle}>Acceso Rápido por Código QR</Text>
                    <Image source={require('./assets/qr-auratec.jpeg')} style={styles.qrImage} />
                    <Text style={[styles.mutedSmall, { textAlign: 'center', marginBottom: 10 }]}>
                      Escanea o valida tu pase QR oficial de AURATEC.
                    </Text>
                    <TouchableOpacity
                      style={styles.primaryBtn}
                      onPress={() => handleBiometricOrQrAuth('Código QR Corporativo')}
                    >
                      <Text style={styles.primaryBtnText}>Validar Pase QR</Text>
                    </TouchableOpacity>
                  </View>
                )}

                {/* Método 5: Crear Cuenta */}
                {authMethod === 'register' && (
                  <View>
                    <Text style={styles.fieldLabel}>Nombre completo</Text>
                    <TextInput
                      style={styles.input}
                      placeholder="Tu nombre"
                      placeholderTextColor="#6b7280"
                      value={regName}
                      onChangeText={setRegName}
                    />
                    <Text style={styles.fieldLabel}>Correo electrónico</Text>
                    <TextInput
                      style={styles.input}
                      placeholder="usuario@auratec.mx"
                      placeholderTextColor="#6b7280"
                      value={regEmail}
                      onChangeText={setRegEmail}
                    />
                    <Text style={styles.fieldLabel}>Crear contraseña</Text>
                    <TextInput
                      style={styles.input}
                      placeholder="Mínimo 6 caracteres"
                      placeholderTextColor="#6b7280"
                      secureTextEntry
                      value={regPass}
                      onChangeText={setRegPass}
                    />
                    <TouchableOpacity style={styles.primaryBtn} onPress={handleRegisterAccount}>
                      <Text style={styles.primaryBtnText}>Registrar Cuenta</Text>
                    </TouchableOpacity>
                  </View>
                )}
              </>
            )}
          </View>
        </View>
      </Modal>

      {/* ==================================================================== */}
      {/* MODAL 2: FICHA TÉCNICA DE PRODUCTO                                   */}
      {/* ==================================================================== */}
      <Modal visible={!!selectedProduct} transparent animationType="fade">
        <View style={styles.modalBackdrop}>
          {selectedProduct && (
            <View style={styles.modalCard}>
              <View style={styles.rowBetween}>
                <Text style={styles.memberAreaTag}>{selectedProduct.cat.toUpperCase()}</Text>
                <TouchableOpacity onPress={() => setSelectedProduct(null)}>
                  <Text style={styles.closeIcon}>✕</Text>
                </TouchableOpacity>
              </View>
              <Text style={[styles.itemTitle, { fontSize: 18, marginTop: 4 }]}>{selectedProduct.name}</Text>
              <Text style={styles.priceTag}>${selectedProduct.price.toLocaleString()} MXN</Text>
              <Text style={styles.bodyParagraph}>{selectedProduct.shortDesc}</Text>

              <View style={styles.highlightBox}>
                <Text style={styles.fieldLabel}>Especificaciones Técnicas:</Text>
                {selectedProduct.specs.map((sp, i) => (
                  <Text key={i} style={styles.highlightText}>
                    • {sp}
                  </Text>
                ))}
              </View>

              <TouchableOpacity
                style={[styles.primaryBtn, { marginTop: 12 }]}
                onPress={() => {
                  addToCart(selectedProduct);
                  setSelectedProduct(null);
                }}
              >
                <Text style={styles.primaryBtnText}>Agregar al Cotizador</Text>
              </TouchableOpacity>
            </View>
          )}
        </View>
      </Modal>

      {/* ==================================================================== */}
      {/* MODAL 3: SEMBLANZA COMPLETA DE INTEGRANTE                            */}
      {/* ==================================================================== */}
      <Modal visible={!!selectedMember} transparent animationType="fade">
        <View style={styles.modalBackdrop}>
          {selectedMember && (
            <View style={styles.modalCard}>
              <View style={styles.rowBetween}>
                <Text style={styles.memberAreaTag}>{selectedMember.area.toUpperCase()}</Text>
                <TouchableOpacity onPress={() => setSelectedMember(null)}>
                  <Text style={styles.closeIcon}>✕</Text>
                </TouchableOpacity>
              </View>

              <View style={{ alignItems: 'center', marginVertical: 10 }}>
                <Image source={selectedMember.photo} style={styles.memberAvatarLarge} />
                <Text style={[styles.itemTitle, { fontSize: 18, textAlign: 'center', marginTop: 8 }]}>
                  {selectedMember.name}
                </Text>
                <Text style={styles.memberRole}>{selectedMember.role}</Text>
              </View>

              <Text style={styles.bodyParagraph}>{selectedMember.bio}</Text>
              <Text style={[styles.mutedSmall, { marginTop: 6 }]}>{selectedMember.experience}</Text>

              <View style={styles.highlightBox}>
                <Text style={styles.fieldLabel}>Especialidades:</Text>
                {selectedMember.skills.map((sk, idx) => (
                  <Text key={idx} style={styles.highlightText}>
                    ◆ {sk}
                  </Text>
                ))}
              </View>
            </View>
          )}
        </View>
      </Modal>

      {/* ==================================================================== */}
      {/* MODAL 4: CARRITO / COTIZADOR EMPRESARIAL                             */}
      {/* ==================================================================== */}
      <Modal visible={cartModalVisible} transparent animationType="slide">
        <View style={styles.modalBackdrop}>
          <View style={styles.modalCard}>
            <View style={styles.rowBetween}>
              <Text style={styles.goldSectionTitle}>Cotizador AURATEC ({cartCount})</Text>
              <TouchableOpacity onPress={() => setCartModalVisible(false)}>
                <Text style={styles.closeIcon}>✕</Text>
              </TouchableOpacity>
            </View>

            {cart.length === 0 ? (
              <Text style={[styles.mutedSmall, { marginVertical: 16 }]}>
                Aún no has agregado productos. Explora el catálogo para armar tu cotización.
              </Text>
            ) : (
              <ScrollView style={{ maxHeight: 280 }}>
                {cart.map((item) => (
                  <View key={item.id} style={styles.cartItemRow}>
                    <View style={{ flex: 1 }}>
                      <Text style={styles.itemTitle}>{item.name}</Text>
                      <Text style={styles.mutedSmall}>
                        ${item.price.toLocaleString()} MXN c/u
                      </Text>
                    </View>
                    <View style={styles.qtyControls}>
                      <TouchableOpacity style={styles.qtyBtn} onPress={() => updateCartQty(item.id, -1)}>
                        <Text style={styles.qtyBtnText}>-</Text>
                      </TouchableOpacity>
                      <Text style={styles.qtyValue}>{item.qty}</Text>
                      <TouchableOpacity style={styles.qtyBtn} onPress={() => updateCartQty(item.id, 1)}>
                        <Text style={styles.qtyBtnText}>+</Text>
                      </TouchableOpacity>
                    </View>
                  </View>
                ))}
              </ScrollView>
            )}

            {cart.length > 0 && (
              <View style={styles.cartSummaryBox}>
                <View style={styles.rowBetween}>
                  <Text style={styles.mutedSmall}>Subtotal:</Text>
                  <Text style={styles.bodyParagraph}>${cartSubtotal.toLocaleString()} MXN</Text>
                </View>
                <View style={styles.rowBetween}>
                  <Text style={styles.mutedSmall}>IVA (16%):</Text>
                  <Text style={styles.bodyParagraph}>${cartIva.toLocaleString()} MXN</Text>
                </View>
                <View style={[styles.rowBetween, { marginTop: 6 }]}>
                  <Text style={styles.itemTitle}>Total Estimado:</Text>
                  <Text style={styles.priceTag}>${cartTotal.toLocaleString()} MXN</Text>
                </View>
                <TouchableOpacity style={[styles.primaryBtn, { marginTop: 10 }]} onPress={confirmQuoteOrder}>
                  <Text style={styles.primaryBtnText}>Generar Cotización Formal</Text>
                </TouchableOpacity>
              </View>
            )}
          </View>
        </View>
      </Modal>
    </SafeAreaView>
  );
}

// ============================================================================
// HOJA DE ESTILOS CORPORATIVA AURATEC (DARK & GOLD)
// ============================================================================

const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
    backgroundColor: '#0a0b0e',
    paddingTop: Platform.OS === 'android' ? 6 : 0,
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: 14,
    paddingVertical: 10,
    backgroundColor: '#0e1015',
    borderBottomWidth: 1,
    borderBottomColor: '#262b36',
  },
  brandContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 9,
  },
  headerLogo: {
    width: 38,
    height: 38,
    borderRadius: 8,
    borderWidth: 1,
    borderColor: '#e5b84b',
  },
  brandTitle: {
    color: '#f3f4f6',
    fontSize: 19,
    fontWeight: '900',
    letterSpacing: 1.2,
  },
  goldText: {
    color: '#e5b84b',
  },
  brandSub: {
    color: '#9ca3af',
    fontSize: 9,
    fontWeight: '700',
    letterSpacing: 0.8,
  },
  headerActions: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
  },
  cartHeaderBtn: {
    backgroundColor: '#191d26',
    borderWidth: 1,
    borderColor: '#262b36',
    paddingHorizontal: 10,
    paddingVertical: 7,
    borderRadius: 8,
  },
  cartHeaderText: {
    color: '#e5b84b',
    fontWeight: '700',
    fontSize: 12,
  },
  authHeaderBtn: {
    backgroundColor: '#e5b84b',
    paddingHorizontal: 12,
    paddingVertical: 7,
    borderRadius: 8,
    maxWidth: 135,
  },
  authHeaderText: {
    color: '#0a0b0e',
    fontWeight: '800',
    fontSize: 12,
  },
  navBarWrapper: {
    backgroundColor: '#0d0f14',
    borderBottomWidth: 1,
    borderBottomColor: '#1f2430',
  },
  navBarContent: {
    paddingHorizontal: 12,
    paddingVertical: 8,
    gap: 8,
  },
  navTab: {
    paddingHorizontal: 13,
    paddingVertical: 7,
    borderRadius: 8,
    backgroundColor: '#13161c',
    borderWidth: 1,
    borderColor: '#1f2430',
  },
  navTabActive: {
    backgroundColor: 'rgba(229, 184, 75, 0.16)',
    borderColor: '#e5b84b',
  },
  navTabText: {
    color: '#9ca3af',
    fontWeight: '600',
    fontSize: 13,
  },
  navTabTextActive: {
    color: '#e5b84b',
    fontWeight: '700',
  },
  mainScroll: {
    padding: 16,
    paddingBottom: 48,
  },
  sectionGap: {
    gap: 14,
  },
  heroCard: {
    backgroundColor: '#13161c',
    borderRadius: 16,
    padding: 20,
    borderWidth: 1,
    borderColor: 'rgba(229, 184, 75, 0.4)',
    alignItems: 'center',
  },
  heroImage: {
    width: 190,
    height: 115,
    borderRadius: 12,
    marginBottom: 12,
  },
  badgePill: {
    backgroundColor: 'rgba(229, 184, 75, 0.14)',
    paddingHorizontal: 10,
    paddingVertical: 4,
    borderRadius: 999,
    marginBottom: 8,
  },
  badgePillSmall: {
    backgroundColor: 'rgba(229, 184, 75, 0.14)',
    paddingHorizontal: 8,
    paddingVertical: 3,
    borderRadius: 6,
  },
  badgePillText: {
    color: '#e5b84b',
    fontSize: 10,
    fontWeight: '800',
    letterSpacing: 0.5,
  },
  heroTitle: {
    color: '#f3f4f6',
    fontSize: 21,
    fontWeight: '800',
    textAlign: 'center',
    marginBottom: 8,
  },
  heroBtnRow: {
    flexDirection: 'row',
    gap: 10,
    marginTop: 14,
    width: '100%',
  },
  metricsGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 8,
  },
  metricBox: {
    width: '48.5%',
    backgroundColor: '#13161c',
    borderWidth: 1,
    borderColor: '#262b36',
    borderRadius: 12,
    padding: 12,
    alignItems: 'center',
  },
  metricValue: {
    color: '#e5b84b',
    fontSize: 16,
    fontWeight: '800',
  },
  metricLabel: {
    color: '#9ca3af',
    fontSize: 11,
    marginTop: 2,
  },
  card: {
    backgroundColor: '#13161c',
    borderRadius: 14,
    padding: 16,
    borderWidth: 1,
    borderColor: '#262b36',
    gap: 6,
  },
  goldCard: {
    backgroundColor: '#141821',
    borderRadius: 14,
    padding: 16,
    borderWidth: 1,
    borderColor: 'rgba(229, 184, 75, 0.45)',
    gap: 6,
  },
  pageTitle: {
    color: '#f3f4f6',
    fontSize: 21,
    fontWeight: '800',
  },
  goldSectionTitle: {
    color: '#e5b84b',
    fontSize: 17,
    fontWeight: '800',
  },
  itemTitle: {
    color: '#f3f4f6',
    fontSize: 15,
    fontWeight: '700',
  },
  bodyParagraph: {
    color: '#e5e7eb',
    fontSize: 14,
    lineHeight: 20,
  },
  mutedParagraph: {
    color: '#9ca3af',
    fontSize: 13,
    lineHeight: 19,
    textAlign: 'center',
  },
  mutedSmall: {
    color: '#9ca3af',
    fontSize: 12.5,
    lineHeight: 18,
  },
  offeringRow: {
    flexDirection: 'row',
    gap: 10,
    alignItems: 'flex-start',
    backgroundColor: '#191d26',
    padding: 10,
    borderRadius: 10,
  },
  offeringCodeBox: {
    backgroundColor: 'rgba(229, 184, 75, 0.16)',
    borderWidth: 1,
    borderColor: '#e5b84b',
    borderRadius: 8,
    paddingHorizontal: 8,
    paddingVertical: 4,
  },
  offeringCodeText: {
    color: '#e5b84b',
    fontWeight: '800',
    fontSize: 12,
  },
  valueItem: {
    borderLeftWidth: 2,
    borderLeftColor: '#e5b84b',
    paddingLeft: 10,
  },
  memberCard: {
    flexDirection: 'row',
    gap: 12,
    backgroundColor: '#13161c',
    borderRadius: 14,
    padding: 14,
    borderWidth: 1,
    borderColor: '#262b36',
    alignItems: 'center',
  },
  memberAvatar: {
    width: 72,
    height: 72,
    borderRadius: 36,
    borderWidth: 2,
    borderColor: '#e5b84b',
    backgroundColor: '#191d26',
  },
  memberAvatarLarge: {
    width: 96,
    height: 96,
    borderRadius: 48,
    borderWidth: 3,
    borderColor: '#e5b84b',
  },
  memberAreaTag: {
    color: '#e5b84b',
    fontSize: 10,
    fontWeight: '800',
    letterSpacing: 0.6,
  },
  memberRole: {
    color: '#d1d5db',
    fontSize: 12.5,
    fontWeight: '600',
    marginBottom: 4,
  },
  linkHint: {
    color: '#e5b84b',
    fontSize: 11.5,
    fontWeight: '700',
    marginTop: 5,
  },
  rowBetween: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  filterChip: {
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: 999,
    backgroundColor: '#13161c',
    borderWidth: 1,
    borderColor: '#262b36',
  },
  filterChipActive: {
    backgroundColor: '#e5b84b',
    borderColor: '#e5b84b',
  },
  filterChipText: {
    color: '#9ca3af',
    fontSize: 12,
    fontWeight: '700',
  },
  filterChipTextActive: {
    color: '#0a0b0e',
  },
  priceTag: {
    color: '#e5b84b',
    fontSize: 18,
    fontWeight: '800',
  },
  stockText: {
    color: '#22c55e',
    fontSize: 12,
    fontWeight: '600',
  },
  productBtnRow: {
    flexDirection: 'row',
    gap: 8,
    marginTop: 8,
  },
  primaryBtn: {
    backgroundColor: '#e5b84b',
    paddingVertical: 11,
    paddingHorizontal: 14,
    borderRadius: 9,
    alignItems: 'center',
    justifyContent: 'center',
  },
  primaryBtnText: {
    color: '#0a0b0e',
    fontWeight: '800',
    fontSize: 13.5,
  },
  outlineBtn: {
    backgroundColor: 'transparent',
    borderWidth: 1,
    borderColor: '#e5b84b',
    paddingVertical: 10,
    paddingHorizontal: 14,
    borderRadius: 9,
    alignItems: 'center',
    justifyContent: 'center',
  },
  outlineBtnText: {
    color: '#e5b84b',
    fontWeight: '700',
    fontSize: 13,
  },
  dangerBtn: {
    backgroundColor: '#ef4444',
    paddingVertical: 11,
    borderRadius: 9,
    alignItems: 'center',
  },
  dangerBtnText: {
    color: '#ffffff',
    fontWeight: '800',
    fontSize: 13.5,
  },
  input: {
    backgroundColor: '#191d26',
    borderWidth: 1,
    borderColor: '#262b36',
    borderRadius: 9,
    color: '#f3f4f6',
    paddingHorizontal: 12,
    paddingVertical: 10,
    fontSize: 14,
    marginBottom: 8,
  },
  fieldLabel: {
    color: '#d1d5db',
    fontSize: 12.5,
    fontWeight: '700',
    marginTop: 4,
    marginBottom: 4,
  },
  quickPromptChip: {
    backgroundColor: '#191d26',
    borderWidth: 1,
    borderColor: 'rgba(229, 184, 75, 0.4)',
    paddingHorizontal: 10,
    paddingVertical: 6,
    borderRadius: 8,
  },
  quickPromptText: {
    color: '#e5b84b',
    fontSize: 11.5,
    fontWeight: '600',
  },
  chatContainer: {
    backgroundColor: '#101319',
    borderRadius: 10,
    padding: 10,
    borderWidth: 1,
    borderColor: '#262b36',
    gap: 8,
    marginBottom: 8,
  },
  chatBubble: {
    padding: 10,
    borderRadius: 10,
    maxWidth: '90%',
  },
  chatBot: {
    backgroundColor: '#1d222e',
    alignSelf: 'flex-start',
    borderLeftWidth: 3,
    borderLeftColor: '#e5b84b',
  },
  chatUser: {
    backgroundColor: '#e5b84b',
    alignSelf: 'flex-end',
  },
  chatBotText: {
    color: '#f3f4f6',
    fontSize: 13,
    lineHeight: 18,
  },
  chatUserText: {
    color: '#0a0b0e',
    fontSize: 13,
    fontWeight: '700',
  },
  radioOption: {
    padding: 10,
    borderRadius: 8,
    backgroundColor: '#191d26',
    borderWidth: 1,
    borderColor: '#262b36',
  },
  radioOptionActive: {
    borderColor: '#e5b84b',
    backgroundColor: 'rgba(229, 184, 75, 0.12)',
  },
  radioText: {
    color: '#e5e7eb',
    fontSize: 13,
  },
  ticketBox: {
    backgroundColor: '#191d26',
    padding: 12,
    borderRadius: 10,
    borderWidth: 1,
    borderColor: '#262b36',
    gap: 4,
    marginTop: 6,
  },
  ticketFolio: {
    color: '#e5b84b',
    fontWeight: '800',
    fontSize: 13,
  },
  ticketStatus: {
    color: '#22c55e',
    fontSize: 12,
    fontWeight: '700',
    marginTop: 4,
  },
  progressBarBg: {
    height: 6,
    backgroundColor: '#262b36',
    borderRadius: 4,
    overflow: 'hidden',
    marginTop: 4,
  },
  progressBarFill: {
    height: '100%',
    backgroundColor: '#e5b84b',
  },
  durationTag: {
    color: '#9ca3af',
    fontSize: 11.5,
    fontWeight: '700',
  },
  highlightBox: {
    backgroundColor: '#191d26',
    padding: 10,
    borderRadius: 9,
    marginTop: 6,
    gap: 4,
  },
  highlightText: {
    color: '#d1d5db',
    fontSize: 12.5,
  },
  slideCard: {
    backgroundColor: '#141821',
    borderRadius: 16,
    padding: 18,
    borderWidth: 1,
    borderColor: '#e5b84b',
    gap: 8,
  },
  slideCounter: {
    color: '#e5b84b',
    fontWeight: '800',
    fontSize: 13,
  },
  slideTitle: {
    color: '#f3f4f6',
    fontSize: 20,
    fontWeight: '800',
    marginTop: 4,
  },
  slideSubtitle: {
    color: '#e5b84b',
    fontSize: 13,
    fontWeight: '700',
  },
  slideBulletsBox: {
    backgroundColor: '#101319',
    padding: 12,
    borderRadius: 10,
    borderWidth: 1,
    borderColor: '#262b36',
    gap: 6,
    marginTop: 4,
  },
  slideBulletItem: {
    color: '#e5e7eb',
    fontSize: 13,
    lineHeight: 19,
  },
  dotsRow: {
    flexDirection: 'row',
    justifyContent: 'center',
    gap: 6,
    marginVertical: 8,
  },
  dot: {
    width: 8,
    height: 8,
    borderRadius: 4,
    backgroundColor: '#262b36',
  },
  dotActive: {
    width: 20,
    backgroundColor: '#e5b84b',
  },
  slideControlsRow: {
    flexDirection: 'row',
    gap: 10,
  },
  qrCardBox: {
    alignItems: 'center',
    backgroundColor: '#191d26',
    padding: 14,
    borderRadius: 12,
    borderWidth: 1,
    borderStyle: 'dashed',
    borderColor: '#e5b84b',
    marginTop: 10,
    gap: 8,
  },
  qrImage: {
    width: 155,
    height: 155,
    borderRadius: 10,
    borderWidth: 2,
    borderColor: '#e5b84b',
    backgroundColor: '#ffffff',
  },
  faqBox: {
    backgroundColor: '#191d26',
    padding: 12,
    borderRadius: 10,
    marginTop: 6,
  },
  modalBackdrop: {
    flex: 1,
    backgroundColor: 'rgba(0, 0, 0, 0.84)',
    justifyContent: 'center',
    padding: 16,
  },
  modalCard: {
    backgroundColor: '#13161c',
    borderRadius: 16,
    padding: 18,
    borderWidth: 1,
    borderColor: '#e5b84b',
    gap: 8,
  },
  closeIcon: {
    color: '#9ca3af',
    fontSize: 22,
    fontWeight: '700',
    paddingHorizontal: 4,
  },
  authMethodRow: {
    flexDirection: 'row',
    gap: 5,
    marginVertical: 8,
  },
  authMethodBtn: {
    flex: 1,
    backgroundColor: '#191d26',
    paddingVertical: 8,
    borderRadius: 8,
    alignItems: 'center',
    borderWidth: 1,
    borderColor: '#262b36',
  },
  authMethodBtnActive: {
    borderColor: '#e5b84b',
    backgroundColor: 'rgba(229, 184, 75, 0.16)',
  },
  authMethodText: {
    color: '#9ca3af',
    fontSize: 11,
    fontWeight: '700',
  },
  authMethodTextActive: {
    color: '#e5b84b',
  },
  bioPanel: {
    alignItems: 'center',
    backgroundColor: '#191d26',
    padding: 16,
    borderRadius: 12,
    borderWidth: 1,
    borderStyle: 'dashed',
    borderColor: '#e5b84b',
    gap: 6,
  },
  bioEmoji: {
    fontSize: 44,
  },
  cartItemRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    backgroundColor: '#191d26',
    padding: 10,
    borderRadius: 9,
    marginBottom: 8,
    gap: 8,
  },
  qtyControls: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
  },
  qtyBtn: {
    backgroundColor: '#e5b84b',
    width: 26,
    height: 26,
    borderRadius: 6,
    alignItems: 'center',
    justifyContent: 'center',
  },
  qtyBtnText: {
    color: '#0a0b0e',
    fontWeight: '900',
    fontSize: 15,
  },
  qtyValue: {
    color: '#f3f4f6',
    fontWeight: '800',
    fontSize: 14,
  },
  cartSummaryBox: {
    borderTopWidth: 1,
    borderTopColor: '#262b36',
    paddingTop: 10,
    marginTop: 4,
  },
});