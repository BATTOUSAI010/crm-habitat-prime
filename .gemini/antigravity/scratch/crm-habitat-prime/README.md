# 🏢 Habitat Prime CRM - Sistema de Gestión Inmobiliaria Premium

## ✨ Características Principales

### 🎨 Diseño Premium
- **Modo oscuro elegante** con gradientes vibrantes
- **Glassmorfismo** (efecto de vidrio esmerilado) en todas las tarjetas
- **Animaciones suaves** y micro-interacciones
- **Paleta de colores profesional** con azul, dorado y púrpura
- **Tipografía moderna** usando Google Fonts (Inter)

### 📊 Dashboard Completo
- **4 Tarjetas de estadísticas** con iconos animados:
  - Leads Totales
  - Propiedades Activas
  - Conversiones
  - Ingresos del Mes
- **Widget de Leads Recientes** con 5 leads de ejemplo
- **Gráfico de actividad mensual** dibujado con Canvas
- **Propiedades destacadas** con imágenes
- **Acciones rápidas** para tareas comunes

### 💬 Integración de WhatsApp
- **Modal interactivo** para chat de WhatsApp
- **5 leads precargados** con conversaciones simuladas
- **Envío de mensajes en tiempo real**
- **Respuestas automáticas** simuladas
- **Diseño fiel** a la interfaz de WhatsApp

### 🎯 Funcionalidades
- Navegación lateral completa
- Barra de búsqueda funcional
- Notificaciones con badge
- Perfil de usuario
- Diseño responsive
- Efectos hover en todos los elementos interactivos

## 🚀 Cómo Usar

### Opción 1: Abrir directamente
1. Navega a: `C:\Users\Calin\.gemini\antigravity\scratch\crm-habitat-prime`
2. Haz doble clic en `index.html`
3. Se abrirá en tu navegador predeterminado

### Opción 2: Servidor local (recomendado)
```bash
cd C:\Users\Calin\.gemini\antigravity\scratch\crm-habitat-prime
python -m http.server 8000
```
Luego abre: `http://localhost:8000`

### Opción 3: Live Server (VS Code)
1. Instala la extensión "Live Server" en VS Code
2. Haz clic derecho en `index.html`
3. Selecciona "Open with Live Server"

## 📁 Estructura del Proyecto

```
crm-habitat-prime/
├── index.html      # Estructura HTML principal
├── styles.css      # Estilos premium con glassmorfismo
├── script.js       # Lógica y funcionalidad interactiva
└── README.md       # Este archivo
```

## 🎨 Características de Diseño

### Colores Principales
- **Primario**: Azul (#3b82f6)
- **Secundario**: Dorado (#f59e0b)
- **Acento**: Púrpura (#8b5cf6)
- **Fondo oscuro**: Gradiente azul oscuro
- **Texto**: Blanco y grises claros

### Efectos Visuales
- Glassmorfismo con `backdrop-filter: blur(20px)`
- Sombras con glow en elementos principales
- Gradientes lineales en botones y tarjetas
- Animaciones de hover con `transform` y `scale`
- Transiciones suaves de 250ms
- Partículas flotantes sutiles en el fondo

## 💬 Funcionalidad de WhatsApp

### Leads Precargados
1. **Ana Martínez** - Apartamento en Polanco
2. **Carlos Rodríguez** - Casa en Las Lomas
3. **María González** - Penthouse en Santa Fe
4. **Juan Pérez** - Oficina en Reforma
5. **Laura Sánchez** - Departamento en Condesa

### Cómo usar el chat
1. Haz clic en el ícono de WhatsApp (verde) al lado de cualquier lead
2. Se abrirá una ventana modal con el historial de conversación
3. Escribe un mensaje en el campo inferior
4. Presiona Enter o haz clic en el botón de enviar
5. Recibirás una respuesta automática después de 2 segundos

## 🎯 Próximas Mejoras Sugeridas

- [ ] Backend con Node.js/Express
- [ ] Base de datos (MongoDB/PostgreSQL)
- [ ] Autenticación de usuarios
- [ ] Integración real con WhatsApp API
- [ ] Sistema de roles y permisos
- [ ] Exportación de reportes PDF
- [ ] Calendario interactivo con citas
- [ ] Gestión de documentos
- [ ] Dashboard de analytics avanzado
- [ ] Notificaciones en tiempo real

## 🌐 Navegadores Compatibles

- ✅ Google Chrome (recomendado)
- ✅ Microsoft Edge
- ✅ Firefox
- ✅ Safari
- ⚠️ Internet Explorer (no soportado)

## 📱 Responsive Design

La aplicación se adapta automáticamente a diferentes tamaños de pantalla:
- **Desktop**: Experiencia completa con sidebar
- **Tablet**: Layout adaptado
- **Mobile**: Sidebar colapsable (en desarrollo)

## 🎨 Personalización

### Cambiar colores
Edita las variables CSS en `styles.css`:
```css
:root {
    --color-primary: #3b82f6;
    --color-secondary: #f59e0b;
    --color-accent: #8b5cf6;
    /* ... más variables */
}
```

### Agregar más leads
Edita el array `leadsData` en `script.js`:
```javascript
const leadsData = [
    {
        id: 6,
        name: 'Tu Nombre',
        initials: 'TN',
        property: 'Tu Propiedad',
        // ... más campos
    }
];
```

## 🤝 Soporte

Para cualquier duda o sugerencia, el código está completamente comentado y estructurado de forma modular para facilitar modificaciones.

## 📄 Licencia

Este proyecto fue creado para Habitat Prime Consulting.

---

**Desarrollado con ❤️ usando tecnologías web modernas**
