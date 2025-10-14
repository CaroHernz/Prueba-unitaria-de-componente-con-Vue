<div align=center>

# Pruebas Unitarias en Vue 
Este proyecto demuestra la implementación de pruebas unitarias en Vue 3 usando Vitest y Vue Test Utils.

<img src="https://img.shields.io/badge/Vue.js-3.x-4FC08D?logo=vuedotjs" > 
<img src="https://img.shields.io/badge/Bootstrap-5.x-7952B3?logo=bootstrap" > 
<img src="https://img.shields.io/badge/Vite-4.x-646CFF?logo=vite" >

</div>

## 🎯 Objetivo

Implementar pruebas unitarias para verificar el correcto funcionamiento de un componente Header que recibe props.

## 📦 Componentes

### Header.vue
Componente que muestra un encabezado con título y color personalizable.

**Props:**
- `titulo` (String): Texto del título (requerido)
- `color` (String): Color de fondo (opcional, default: 'rgb(44, 62, 80)')

## 🧪 Pruebas Unitarias

### header.spec.js
Contiene las siguientes pruebas:

1. **Prueba de título**: Verifica que el componente recibe y muestra el título correctamente
2. **Prueba de título y color**: Verifica que ambas props se reciben y aplican correctamente
3. **Prueba de valores por defecto**: Verifica los valores por defecto cuando no se pasan props

## 🚀 Instalación y Uso

````bash
# Instalar dependencias
npm install

# Ejecutar pruebas en modo watch
npm run test

# Ejecutar pruebas una vez
npm run test:run

# Servidor de desarrollo
npm run dev

````

## 🛠️ Tecnologías
- Vue 3
- Vite
- Vitest
- Vue Test Utils
- JSDOM

## 📝 Notas
Las pruebas verifican:
- Recepción correcta de props
- Renderizado del contenido
- Aplicación de estilos dinámicos
- Valores por defecto

## Estructura del Proyecto

````
M7 ABP4/
├── src/
│   ├── components/
│   │   └── Header.vue
│   │   └── main.js
│   ├── router/
│   │   └── index.js          # Configuración del router
│   ├── views/
│   │   └── Home.vue          # Página de Inicio
│   ├── App.vue
│   ├── main.js
│   └── ...
├── tests/
│   └── header.spec.js
├── package.json
├── vite.config.js
└── README.md

````

## 🎯 Resumen de lo  aprendido

1. **Pruebas unitarias**: 
   - Configurar el entorno de testing
   - Escribir pruebas para verificar props
2. **Las pruebas unitarias verifican comportamiento, no implementación**
3. **Es mejor usar formatos consistentes** (RGB en ambos lados)
4. **`element.style` es más confiable que `attributes('style')`**
5. **Las props se verifican con `wrapper.props().nombreProp`**



#### Creado por:
<div align= center>
  <a href="https://github.com/CaroHernz">Carolina Hernández</a>

**⭐ ¡Si te gusta este proyecto, dale una estrella en GitHub!**

</div>