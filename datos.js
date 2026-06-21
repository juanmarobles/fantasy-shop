// ============================================================
//  FANTASY SHOP — datos.js
//  CONCEPTO CLAVE: REGISTRO y CLAVE (Unidad: Algoritmos y EDD)
// ============================================================

// ┌─────────────────────────────────────────────────────────┐
// │  DEFINICIÓN DE REGISTRO (Record / Struct)               │
// │  Un registro es una estructura que agrupa campos        │
// │  relacionados bajo un mismo nombre. Cada objeto         │
// │  producto ES un registro con campos definidos.          │
// └─────────────────────────────────────────────────────────┘

//  CAMPOS DEL REGISTRO "Producto":
//  ┌──────────┬──────────┬────────────────────────────────┐
//  │  Campo   │  Tipo    │  Descripción                   │
//  ├──────────┼──────────┼────────────────────────────────┤
//  │  id      │  Number  │  ★ CLAVE PRIMARIA (única)      │
//  │  nombre  │  String  │  Nombre del producto           │
//  │  categoria│ String  │  Tipo / clasificación          │
//  │  precio  │  Number  │  Valor en monedas de oro       │
//  │  rareza  │  String  │  Nivel de rareza               │
//  │  stock   │  Number  │  Unidades disponibles          │
//  │  icono   │  String  │  Emoji representativo          │
//  │  descripcion│String │  Detalle del producto          │
//  │  efecto  │  String  │  Efecto mágico / utilidad      │
//  └──────────┴──────────┴────────────────────────────────┘

//  ★ CLAVE (Key): El campo "id" es la CLAVE del registro.
//    Una clave identifica de forma ÚNICA a cada registro.
//    No puede repetirse. Se usa para buscar, ordenar y
//    acceder a un registro específico en O(1) con tablas hash
//    o en O(log n) con árboles de búsqueda.

const PRODUCTOS = [
  {
    id: 1001,                        // ★ CLAVE — identificador único
    nombre: "Espada del Alba Eterna",
    categoria: "Arma",
    precio: 4500,
    rareza: "Legendario",
    stock: 2,
    icono: "⚔️",
    descripcion: "Forjada en el corazón de una estrella moribunda, esta espada irradia luz pura capaz de deshacer las sombras más oscuras del reino.",
    efecto: "+80 ATK · Daño de Luz · Ignora 30% de Defensa"
  },
  {
    id: 1002,
    nombre: "Grimorio de las Runas",
    categoria: "Libro",
    precio: 3200,
    rareza: "Épico",
    stock: 5,
    icono: "📖",
    descripcion: "Un tomo ancestral encuadernado en piel de dragón. Sus páginas cambian de escritura según el lector, revelando hechizos olvidados.",
    efecto: "+60 MAG · Desbloquea 3 hechizos elementales"
  },
  {
    id: 1003,
    nombre: "Poción de Vida Suprema",
    categoria: "Poción",
    precio: 850,
    rareza: "Raro",
    stock: 24,
    icono: "🧪",
    descripcion: "Destilada de hierbas del Valle Eterno y lágrimas de fénix. Restaura la vitalidad al instante con un destello dorado.",
    efecto: "Restaura 500 HP · Cura envenenamiento"
  },
  {
    id: 1004,
    nombre: "Capa del Crepúsculo",
    categoria: "Armadura",
    precio: 2700,
    rareza: "Épico",
    stock: 3,
    icono: "🧥",
    descripcion: "Tejida con hilos de oscuridad y luz del ocaso, esta capa otorga a su portador la capacidad de moverse entre sombras sin ser detectado.",
    efecto: "+45 DEF · Sigilo +70% · Velocidad +20"
  },
  {
    id: 1005,
    nombre: "Amuleto del Viento Norte",
    categoria: "Accesorio",
    precio: 1200,
    rareza: "Raro",
    stock: 11,
    icono: "🔮",
    descripcion: "Tallado en hielo eterno por los elfos del norte. Pulsa con una energía gélida que ralentiza el tiempo para quien lo porta.",
    efecto: "+25 AGI · Resistencia Hielo 40% · Enfriamiento -15%"
  },
  {
    id: 1006,
    nombre: "Orbe del Caos Primordial",
    categoria: "Artefacto",
    precio: 9999,
    rareza: "Mítico",
    stock: 1,
    icono: "🌀",
    descripcion: "Se dice que este orbe contiene un fragmento del caos que existió antes de la creación. Solo uno existe en el mundo conocido.",
    efecto: "+999 TODOS STATS · Habilidad Única: Reescribir Realidad"
  },
  {
    id: 1007,
    nombre: "Flecha del Cazador Estelar",
    categoria: "Arma",
    precio: 320,
    rareza: "Común",
    stock: 200,
    icono: "🏹",
    descripcion: "Flechas estándar usadas por los guardabosques del reino. Hechas de madera de roble centenario con punta de hierro.",
    efecto: "+15 ATK a Distancia · Precisión +10"
  },
  {
    id: 1008,
    nombre: "Escudo del Guardián Solar",
    categoria: "Armadura",
    precio: 3800,
    rareza: "Legendario",
    stock: 2,
    icono: "🛡️",
    descripcion: "Bañado en la luz del sol durante 40 días por los paladines de la Orden Dorada. Refleja conjuros oscuros hacia quien los lanza.",
    efecto: "+100 DEF · Reflexión Mágica 25% · Inmune Maldición"
  },
  {
    id: 1009,
    nombre: "Elixir de Sabiduría",
    categoria: "Poción",
    precio: 1500,
    rareza: "Épico",
    stock: 8,
    icono: "✨",
    descripcion: "Una mezcla arcana de polvo de estrella y esencia de fénix azul. Al beberlo, los secretos del universo se revelan brevemente.",
    efecto: "+40 INT · +30 SAB · Duración: 1 hora"
  },
  {
    id: 1010,
    nombre: "Bastón de la Tormenta Perpetua",
    categoria: "Arma",
    precio: 5500,
    rareza: "Mítico",
    stock: 1,
    icono: "⚡",
    descripcion: "Arrancado del núcleo de una tormenta eterna, este bastón conduce rayos del propio cielo. Sólo el elegido puede blandirlo sin morir.",
    efecto: "+120 MAG · Rayo: 200% daño · Puede invocar tormenta"
  }
];

// ============================================================
//  TABLA HASH SIMULADA — Acceso por CLAVE en O(1)
//  Demostramos cómo la clave permite búsqueda directa
// ============================================================
const INDICE_POR_CLAVE = {};
PRODUCTOS.forEach(producto => {
  INDICE_POR_CLAVE[producto.id] = producto;   // clave → registro
});

// ============================================================
//  FUNCIONES DE ACCESO (operaciones sobre registros)
// ============================================================

/** Busca un registro por su CLAVE. O(1) con tabla hash. */
function buscarPorClave(id) {
  return INDICE_POR_CLAVE[id] || null;
}

/** Filtra registros por un CAMPO (búsqueda lineal O(n)). */
function filtrarPorCampo(campo, valor) {
  return PRODUCTOS.filter(p => p[campo] === valor);
}

/** Ordena los registros por un CAMPO numérico o alfabético. */
function ordenarPorCampo(campo, ascendente = true) {
  return [...PRODUCTOS].sort((a, b) => {
    if (a[campo] < b[campo]) return ascendente ? -1 : 1;
    if (a[campo] > b[campo]) return ascendente ? 1 : -1;
    return 0;
  });
}

// Niveles de rareza para colores y filtros
const RAREZA_CONFIG = {
  "Común":     { color: "#9E9E9E", bg: "#2a2a2a", orden: 1 },
  "Raro":      { color: "#4FC3F7", bg: "#0d2a3a", orden: 2 },
  "Épico":     { color: "#CE93D8", bg: "#2d1040", orden: 3 },
  "Legendario":{ color: "#FFD54F", bg: "#3a2800", orden: 4 },
  "Mítico":    { color: "#FF6B6B", bg: "#3a0a0a", orden: 5 }
};
