# Hotel Booking Administration Panel

Este proyecto es una aplicación de administración de reservas de hotel construida utilizando **Next.js** (React 19, TypeScript), **Radix Themes**, **Zod**, **Sonner** y **Vitest**.

El núcleo del reto técnico consiste en diseñar una **arquitectura limpia (Clean Architecture) y desacoplada** que permita alternar el motor de persistencia de datos (entre **ficheros JSON locales** y una **base de datos SQLite**) de forma transparente para el resto de la aplicación sin alterar la lógica de negocio ni la UI.

---

## Planificación y Planteamiento del Proyecto

Desde la recepción del correo con las directrices de la prueba técnica, el proyecto se estructuró siguiendo un enfoque ágil y de entrega incremental:

1. **Enfoque Tecnológico (React & Prisma)**:
   - **React/Next.js**: Al ser la herramienta fundamental requerida para el puesto de trabajo, se optó por estructurar una aplicación interactiva Single Page Application (SPA) sobre Next.js para garantizar un Frontend moderno, modular y reactivo.
   - **Prisma ORM**: Para la capa de persistencia relacional en base de datos, se seleccionó Prisma con el fin de agilizar al máximo la definición del esquema y las migraciones locales en SQLite, evitando boilerplate manual de conexiones SQL y acelerando el desarrollo.

2. **Roadmap y Estimación de Tiempos**:
   Con el fin de asegurar una entrega a tiempo dentro del límite máximo de **4 horas** establecido para la prueba, se definió un Roadmap de desarrollo incremental estructurado en 5 fases con estimaciones aproximadas de tiempo (acumulando un total de 3 horas y 45 minutos para mantener un margen de seguridad):
   - **Fase 1: Configuración Inicial del Proyecto (20 min)**: Inicialización de la estructura de directorios, configuración global (`config.json`) y modelado de tipos base.
   - **Fase 2: Persistencia Backend (1h 15 min)**: Implementación de repositorios de FileSystem (JSON) y SQLite (Prisma), inyectando dinámicamente el adapter correspondiente.
   - **Fase 3: Endpoints de la API Backend (30 min)**: Desarrollo de rutas GET, POST, PUT y DELETE para Clientes, Hoteles y Reservas (Bookings) con control de errores explícito.
   - **Fase 4: Frontend en React (1h)**: Diseño de la interfaz, tablas de listado, modales de formulario dinámicos interactivos y notificaciones rápidas.
   - **Fase 5: Pruebas y Entrega (40 min)**: Configuración básica de tests con Vitest, validación de la documentación y redacción de este informe final en `README.md`.

---

## Arquitectura y Decisiones de Diseño

### 1. Inversión de Dependencias (SOLID)
La lógica del backend y del frontend no interactúa directamente con los detalles de implementación del almacenamiento. En su lugar:
* Se definen interfaces estrictas (`IClientRepository`, `IHotelRepository`, `IHotelBookingRepository`) en `src/lib/repositories/interfaces.ts`.
* Se implementan repositorios concretos para FileSystem (`src/lib/repositories/fs/`) y para Base de Datos (`src/lib/repositories/db/`).
* Una fábrica (`RepositoryFactory` en `src/lib/repositories/factory.ts`) lee el archivo de configuración y se encarga de instanciar e inyectar el repositorio correspondiente de forma dinámica en caliente.

### 2. Conexión Lazy a la Base de Datos (Prisma v7)
El proyecto utiliza **Prisma v7**. En esta versión, Prisma requiere adaptadores de controlador externos. Implementamos el adaptador `@prisma/adapter-better-sqlite3` alimentado por la librería `better-sqlite3`.
* **Optimización (Lazy Loading Singleton)**: La inicialización de la base de datos está encapsulada en la función `getPrisma()` de `src/lib/prisma.ts`. Si la aplicación está configurada en modo FileSystem (`FS`), el motor de la base de datos de SQLite jamás se conecta ni se instancia. Esto previene consumos innecesarios en memoria y evita errores de arranque en entornos que no tengan configurada la base de datos.

### 3. Validación de Datos Centralizada con Zod
Los esquemas de validación de **Zod** se encuentran definidos en `src/lib/validations/schemas.ts`. Esto permite:
* Validar e impedir la persistencia de datos corruptos en el servidor (Route Handlers de Next.js).
* Validar de manera reactiva en el cliente durante el envío de formularios, extrayendo los mensajes de error (`err.issues`) para renderizarlos en vivo debajo de cada campo del formulario.

### 4. UI Premium (Radix Themes + Sonner)
* **Agilización de Estilos e Identidad**: Para evitar tener que diseñar sistemas de diseño y paletas de colores desde cero, se incorporó **Radix Themes** junto con **Sonner**. Esto permitió implementar de forma ágil un tema oscuro (`dark`) elegante y consistente, acelerando el desarrollo de la interfaz.
* **Componente Dialog (Modales)**: Uso de las primitivas de Radix para construir un modal reutilizable (`EntityModal.tsx`) que garantiza accesibilidad nativa (focus trap, cierre con Escape y portales).
* **Notificaciones Fluidas (`sonner`)**: Integración de notificaciones push apilables y animadas para reportar el feedback de las operaciones CRUD inmediatamente al usuario de manera profesional.
* **Selectores Dinámicos**: Mapeo dinámico de Clientes y Hoteles en listas desplegables dentro del formulario de reservas, previniendo errores por carga de IDs manuales y protegiendo la coherencia relacional.

---

## Configuración de Persistencia

El comportamiento de la aplicación está controlado por el archivo `config.json` ubicado en la raíz del proyecto:

```json
{
  "DATA_TYPE": "FS",
  "FS_FOLDER": "./data_fs"
}
```

* **`DATA_TYPE`**: Define el motor de persistencia activo. Puede tomar los valores:
  * `"FS"`: Guarda y lee los datos en archivos JSON organizados por carpetas locales.
  * `"DB"`: Utiliza la base de datos SQLite integrada.
* **`FS_FOLDER`**: Ruta del directorio raíz en el que se crearán las carpetas de las entidades y sus archivos cuando el modo `FS` esté activo.

---

## Instrucciones de Instalación y Ejecución

### 1. Requisitos Previos
* Node.js (versión 18 o superior recomendada)
* npm o yarn

### 2. Instalación de Dependencias
Ejecuta el siguiente comando para descargar e instalar todas las dependencias del proyecto:
```bash
npm install
```

### 3. Preparación de la Base de Datos (Solo si usas el modo "DB")
Para inicializar y migrar el esquema de base de datos de SQLite local, ejecuta:
```bash
npx prisma migrate dev --name init
```
Esto creará el archivo de base de datos local `dev.db`.

### 4. Ejecución en Desarrollo
Inicia el servidor Next.js en modo desarrollo:
```bash
npm run dev
```
La aplicación estará disponible en [http://localhost:3000](http://localhost:3000).

### 5. Compilación para Producción
Puedes verificar que el tipado y el empaquetado optimizado funcionan correctamente ejecutando:
```bash
npm run build
```

---

## Pruebas Unitarias (Testing)

Las pruebas están construidas sobre **Vitest**.

> [!WARNING]
> **Estado de las Pruebas: Incompleto / En desarrollo**
> Debido a limitaciones de tiempo de la prueba técnica, solo se han estructurado pruebas unitarias iniciales (smoke tests) para verificar el almacenamiento físico y recuperación básica de clientes.

* **Ejecución de Tests**:
  ```bash
  npm test
  ```
* **Aislamiento en Testing**: Las pruebas crean de forma dinámica carpetas temporales de test (`data_fs_test_client`) y simulan el cargador de configuraciones mediante mocks. Al finalizar, estas carpetas se eliminan automáticamente.
* **Pendiente por Implementar (Trabajo Futuro)**:
  - Desarrollar la suite de pruebas completa de actualización y borrado para `ClientFsRepository`.
  - Crear e integrar las pruebas unitarias para `HotelFsRepository`.
  - Crear las pruebas unitarias para `HotelBookingFsRepository`, validando el correcto almacenamiento y relación de las entidades.

---

## Uso de Inteligencia Artificial (IA)

Este proyecto ha sido desarrollado utilizando herramientas de Inteligencia Artificial como asistente en modalidad de programación en pareja (Pair Programming), sirviendo de apoyo en las siguientes fases:

1. **Definición de Estructura y SOLID**:
   Una vez decididos los requisitos técnicos, se utilizó la IA para estructurar el árbol de directorios y los esqueletos de los archivos. Esto garantizó un desacoplamiento claro entre la lógica de presentación (UI), controladores de API y capas de persistencia (Repositories), definiendo responsabilidades estrictas en cada módulo.

2. **Resolución de Errores de Dependencias (Prisma v7)**:
   La IA ayudó a diagnosticar y resolver un fallo de compatibilidad de Prisma v7 con Node.js, donde el ORM ya no empaqueta motores nativos y requería la inyección manual de adaptadores de driver (`@prisma/adapter-better-sqlite3` y `better-sqlite3`). Asimismo, nos apoyó a estructurar la carga perezosa (Lazy Singleton) para evitar fallos de conexión en caliente cuando la aplicación arranca bajo el modo FileSystem (`FS`).

3. **Aceleración y Maquetación de la UI**:
   Para acortar drásticamente los tiempos de diseño visual y CSS, se le dieron instrucciones a la IA sobre los componentes requeridos (las vistas por pestañas, los modales y el feedback interactivo). La IA ayudó a generar los componentes React estructurados con **Radix Themes** y **Sonner**, permitiéndonos centrar el foco en las integraciones funcionales, validaciones en tiempo real con Zod y revisión activa de calidad de código.


