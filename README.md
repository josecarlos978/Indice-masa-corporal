# 📊 Calculadora de IMC (Índice de Masa Corporal)

Una aplicación web moderna y elegante para calcular el Índice de Masa Corporal con una interfaz premium que incluye gradientes, efectos de glassmorfismo y animaciones suaves.

![Version](https://img.shields.io/badge/version-1.0.0-blue.svg)
![License](https://img.shields.io/badge/license-MIT-green.svg)

---

## 📋 Tabla de Contenidos

- [Características](#-características)
- [Tecnologías](#-tecnologías)
- [Estructura del Proyecto](#-estructura-del-proyecto)
- [Instalación](#-instalación)
- [Uso](#-uso)
- [Documentación del Código](#-documentación-del-código)
  - [HTML](#html---indexhtml)
  - [JavaScript](#javascript---appjs)
  - [CSS](#css---stylecss)
- [Fórmula del IMC](#-fórmula-del-imc)
- [Rangos de IMC](#-rangos-de-imc)
- [Características de Diseño](#-características-de-diseño)
- [Responsive Design](#-responsive-design)
- [Accesibilidad](#-accesibilidad)

---

## ✨ Características

- ✅ Cálculo preciso del IMC con validación de datos
- 🎨 Diseño premium con gradientes y efectos glassmórficos
- 💫 Animaciones suaves y transiciones fluidas
- 📱 Totalmente responsive (móvil, tablet, desktop)
- ♿ Accesible con soporte para lectores de pantalla
- 🧹 Función de limpieza de formulario
- 📊 Clasificación automática del rango de IMC
- 🎯 Interfaz intuitiva y fácil de usar

---

## 🛠 Tecnologías

- **HTML5** - Estructura semántica
- **CSS3** - Estilos avanzados con variables CSS, gradientes y animaciones
- **JavaScript (Vanilla)** - Lógica de negocio sin dependencias
- **Google Fonts** - Tipografía Poppins

---

## 📁 Estructura del Proyecto

```
DOM-IMC/
│
├── index.html              # Estructura HTML principal
├── style.css               # Estilos CSS con diseño premium
├── app.js                  # Lógica JavaScript para cálculos
├── CalculadoraIMC.jpeg     # Imagen de referencia del diseño
└── README.md              # Este archivo
```

---

## 🚀 Instalación

1. **Clonar o descargar** el proyecto en tu máquina local

2. **Abrir el archivo** `index.html` en tu navegador preferido:
   ```bash
   # Opción 1: Doble clic en index.html
   
   # Opción 2: Desde la terminal
   start index.html  # Windows
   open index.html   # macOS
   xdg-open index.html  # Linux
   ```

3. **No requiere instalación** de dependencias ni servidor - funciona directamente en el navegador

---

## 💡 Uso

1. **Ingresa tu nombre** en el campo "Nombre"
2. **Ingresa tu peso** en kilogramos (ej: 70)
3. **Ingresa tu altura** en metros (ej: 1.75)
4. **Haz clic en "Calcular"** para ver tu IMC y clasificación
5. **Usa "Limpiar"** para resetear el formulario

### Ejemplo de Uso

```
Nombre: Juan
Peso: 70 kg
Altura: 1.75 m

Resultado: Tu IMC es 22.86
Rango: Normal
```

---

## 📖 Documentación del Código

### HTML - `index.html`

#### Estructura Principal

```html
<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>Calculadora IMC</title>
    <link rel="stylesheet" href="style.css">
</head>
```

**Elementos clave:**
- `meta viewport` - Asegura responsive design en dispositivos móviles
- `link stylesheet` - Conecta el archivo CSS para los estilos

#### Formulario de Entrada

```html
<form id="Calculadora">
    <label for="">Nombre</label>
    <input type="text" id="nombre" required placeholder="ingresar nombre">
    
    <label for="">Peso</label>
    <input type="number" id="peso" required placeholder="ingresar peso">
    
    <label for="">Altura</label>
    <input type="number" id="altura" required placeholder="ingresar altura">
    
    <button id="limpiar">Limpiar</button>
    <button type="submit" id="calcularIMC">Calcular</button>
</form>
```

**Elementos del formulario:**
- `id="Calculadora"` - Identificador único del formulario
- `id="nombre"`, `id="peso"`, `id="altura"` - IDs para captura con JavaScript
- `required` - Validación HTML5 de campos obligatorios
- `type="number"` - Asegura entrada numérica para peso y altura
- `placeholder` - Texto de ayuda para el usuario

#### Secciones de Resultados

```html
<section>
    <h2>Tu IMC es:</h2>
    <h3 id="resultado"></h3>
</section>

<section>
    <p>Estas en el rango:</p>
    <h3 id="rango"></h3>
</section>
```

**Elementos de resultados:**
- `id="resultado"` - Muestra el valor calculado del IMC
- `id="rango"` - Muestra la clasificación (Bajo peso, Normal, etc.)

#### Tabla de Referencia

```html
<section>
    <h2>Tabla de IMC</h2>
    <ul>
        <li>Menor a 18.5: Bajo peso</li>
        <li>18.5 - 24.9: Peso normal</li>
        <li>25 - 29.9: Sobrepeso</li>
        <li>30 o más: Obesidad</li>
    </ul>
</section>
```

---

### JavaScript - `app.js`

#### 1. Captura de Elementos del DOM

```javascript
let pesoInpt = document.getElementById("peso");
let alturaInpt = document.getElementById("altura");
let nombreInpt = document.getElementById("nombre");
let limpiarBtn = document.getElementById("limpiar");
let calcularBtn = document.getElementById("calcularIMC");
let resultadoTxt = document.querySelector("#resultado");
let rangoTxt = document.getElementById("rango");
```

**Métodos de selección:**
- `getElementById()` - Más rápido y específico para IDs
- `querySelector()` - Más versátil, usa selectores CSS

#### 2. Event Listener - Calcular IMC

```javascript
calcularBtn.addEventListener("click", function(event){
    event.preventDefault(); // Previene recarga de página
    
    // Convertir valores de string a número
    let pesoValue = parseFloat(pesoInpt.value);
    let alturaValue = parseFloat(alturaInpt.value);
    
    // Validación de datos
    if(isNaN(pesoValue) || isNaN(alturaValue) || alturaValue === 0){
        resultadoTxt.textContent = "Por favor ingresa valores válidos para peso y altura.";
        return;
    }
    
    // Cálculo del IMC
    let imc = pesoValue / (alturaValue * alturaValue);
    resultadoTxt.textContent = `Tu IMC es ${imc.toFixed(2)}`;
    
    // Determinar rango
    let rango = "";
    if(imc < 18.5){
        rango = "Bajo peso";
    } else if(imc >= 18.5 && imc < 24.9){
        rango = "Normal";
    } else if(imc >= 25 && imc < 29.9){
        rango = "Sobrepeso";
    } else {
        rango = "Obesidad";
    }
    rangoTxt.textContent = `Rango: ${rango}`;
});
```

**Funciones clave:**
- `event.preventDefault()` - Evita el comportamiento por defecto del formulario
- `parseFloat()` - Convierte string a número decimal
- `isNaN()` - Verifica si el valor es un número válido
- `toFixed(2)` - Redondea a 2 decimales
- Template literals (`` ` ``) - Interpolación de variables en strings

#### 3. Event Listener - Limpiar Formulario

```javascript
limpiarBtn.addEventListener("click", function(){
    pesoInpt.value = "";
    alturaInpt.value = "";
    nombreInpt.value = "";
    resultadoTxt.textContent = "";
    rangoTxt.textContent = "";
});
```

**Funcionalidad:**
- Resetea todos los campos del formulario
- Limpia los resultados mostrados

---

### CSS - `style.css`

#### 1. Variables CSS (Design Tokens)

```css
:root {
    /* Gradientes */
    --primary-gradient: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
    --secondary-gradient: linear-gradient(135deg, #f093fb 0%, #f5576c 100%);
    --success-gradient: linear-gradient(135deg, #4facfe 0%, #00f2fe 100%);
    
    /* Colores */
    --bg-dark: #0f0c29;
    --text-primary: #ffffff;
    --text-secondary: #b8b5d1;
    
    /* Sombras */
    --shadow-md: 0 4px 16px rgba(0, 0, 0, 0.2);
    --shadow-glow: 0 0 20px rgba(102, 126, 234, 0.4);
    
    /* Espaciado */
    --spacing-sm: 1rem;
    --spacing-md: 1.5rem;
    --spacing-lg: 2rem;
    
    /* Border Radius */
    --radius-md: 12px;
    --radius-lg: 20px;
    
    /* Transiciones */
    --transition-normal: 0.3s ease;
}
```

**Ventajas de las variables CSS:**
- Mantenimiento centralizado
- Consistencia en todo el diseño
- Fácil personalización del tema

#### 2. Estilos Globales

```css
body {
    font-family: 'Poppins', sans-serif;
    background: linear-gradient(135deg, #0f0c29, #302b63, #24243e);
    background-attachment: fixed;
    color: var(--text-primary);
    min-height: 100vh;
    display: flex;
    flex-direction: column;
    align-items: center;
    justify-content: center;
}
```

**Técnicas utilizadas:**
- Flexbox para centrado vertical y horizontal
- Gradiente de fondo fijo
- Tipografía personalizada de Google Fonts

#### 3. Glassmorfismo

```css
#Calculadora {
    background: rgba(255, 255, 255, 0.05);
    backdrop-filter: blur(10px);
    border: 1px solid rgba(255, 255, 255, 0.1);
    border-radius: var(--radius-lg);
    padding: var(--spacing-xl);
    box-shadow: var(--shadow-lg);
}
```

**Propiedades clave:**
- `backdrop-filter: blur()` - Efecto de desenfoque del fondo
- `rgba()` con alpha bajo - Transparencia
- Bordes sutiles para definición

#### 4. Inputs con Efectos Interactivos

```css
input[type="text"],
input[type="number"] {
    background: rgba(255, 255, 255, 0.08);
    border: 2px solid rgba(255, 255, 255, 0.1);
    transition: all var(--transition-normal);
}

input:focus {
    background: rgba(255, 255, 255, 0.12);
    border-color: #667eea;
    box-shadow: 0 0 0 3px rgba(102, 126, 234, 0.2);
    transform: translateY(-2px);
}
```

**Efectos de interacción:**
- Cambio de fondo en focus
- Borde con color de acento
- Elevación sutil con transform
- Sombra de resplandor

#### 5. Botones con Gradientes

```css
#calcularIMC {
    background: var(--primary-gradient);
    color: var(--text-primary);
}

#calcularIMC:hover {
    transform: translateY(-3px);
    box-shadow: var(--shadow-glow), var(--shadow-lg);
    filter: brightness(1.1);
}
```

**Efectos hover:**
- Elevación con translateY
- Sombra de resplandor
- Aumento de brillo

#### 6. Animaciones

```css
@keyframes fadeInUp {
    from {
        opacity: 0;
        transform: translateY(20px);
    }
    to {
        opacity: 1;
        transform: translateY(0);
    }
}

#Calculadora {
    animation: fadeInUp 0.6s ease;
}
```

**Animaciones implementadas:**
- `fadeInDown` - Para el título
- `fadeInUp` - Para formulario y secciones
- `pulse` - Para el resultado del IMC

#### 7. Responsive Design

```css
@media (max-width: 768px) {
    h1 {
        font-size: 2rem;
    }
    
    button {
        width: 100%;
        margin-right: 0;
        margin-bottom: var(--spacing-sm);
    }
}

@media (max-width: 480px) {
    body {
        padding: var(--spacing-sm);
    }
    
    h1 {
        font-size: 1.75rem;
    }
}
```

**Breakpoints:**
- `768px` - Tablets
- `480px` - Móviles pequeños

---

## 📐 Fórmula del IMC

El Índice de Masa Corporal se calcula con la siguiente fórmula:

```
IMC = peso (kg) / altura² (m²)
```

### Ejemplo de Cálculo

```javascript
// Datos de entrada
peso = 70 kg
altura = 1.75 m

// Cálculo
IMC = 70 / (1.75 * 1.75)
IMC = 70 / 3.0625
IMC = 22.86
```

---

## 📊 Rangos de IMC

| IMC | Clasificación | Color en la App |
|-----|---------------|-----------------|
| < 18.5 | Bajo peso | Azul claro |
| 18.5 - 24.9 | Peso normal | Cian |
| 25 - 29.9 | Sobrepeso | Rosa |
| ≥ 30 | Obesidad | Rojo |

---

## 🎨 Características de Diseño

### Paleta de Colores

- **Fondo principal**: Gradiente púrpura oscuro (`#0f0c29` → `#302b63` → `#24243e`)
- **Gradiente primario**: Púrpura a violeta (`#667eea` → `#764ba2`)
- **Gradiente de éxito**: Azul a cian (`#4facfe` → `#00f2fe`)
- **Texto primario**: Blanco (`#ffffff`)
- **Texto secundario**: Púrpura claro (`#b8b5d1`)

### Tipografía

- **Fuente**: Poppins (Google Fonts)
- **Pesos**: 300 (Light), 400 (Regular), 500 (Medium), 600 (Semi-Bold), 700 (Bold)
- **Tamaños**:
  - H1: 2.5rem (40px)
  - H2: 1.5rem (24px)
  - H3: 1.8rem (28.8px)
  - Body: 1rem (16px)

### Efectos Visuales

1. **Glassmorfismo**: Fondos semi-transparentes con desenfoque
2. **Gradientes**: Múltiples gradientes para diferentes elementos
3. **Sombras**: Sistema de sombras de 3 niveles (sm, md, lg)
4. **Animaciones**: Transiciones suaves en todos los elementos interactivos

---

## 📱 Responsive Design

La aplicación se adapta a diferentes tamaños de pantalla:

### Desktop (> 768px)
- Layout de dos columnas para botones
- Tipografía grande y espaciosa
- Efectos hover completos

### Tablet (≤ 768px)
- Botones apilados verticalmente
- Tipografía reducida
- Padding ajustado

### Mobile (≤ 480px)
- Layout compacto
- Tipografía optimizada para lectura móvil
- Espaciado mínimo para maximizar contenido

---

## ♿ Accesibilidad

### Características Implementadas

1. **Focus Indicators**: Bordes visibles en elementos enfocados
   ```css
   button:focus, input:focus {
       outline: 3px solid rgba(102, 126, 234, 0.5);
       outline-offset: 2px;
   }
   ```

2. **Reduced Motion**: Respeta preferencias de movimiento reducido
   ```css
   @media (prefers-reduced-motion: reduce) {
       * {
           animation-duration: 0.01ms !important;
           transition-duration: 0.01ms !important;
       }
   }
   ```

3. **Contraste de Colores**: Alto contraste entre texto y fondo
4. **HTML Semántico**: Uso de etiquetas apropiadas (`<section>`, `<label>`, etc.)
5. **Validación de Formulario**: Atributo `required` en campos obligatorios

---

## 🔧 Personalización

### Cambiar Colores

Edita las variables CSS en `style.css`:

```css
:root {
    --primary-gradient: linear-gradient(135deg, #TU_COLOR_1, #TU_COLOR_2);
    --bg-dark: #TU_COLOR_FONDO;
}
```

### Cambiar Tipografía

Reemplaza la fuente en el `@import` y la variable:

```css
@import url('https://fonts.googleapis.com/css2?family=TU_FUENTE&display=swap');

body {
    font-family: 'TU_FUENTE', sans-serif;
}
```

### Ajustar Animaciones

Modifica las duraciones en las variables:

```css
:root {
    --transition-normal: 0.5s ease; /* Más lento */
}
```

---

## 📝 Notas Técnicas

### Buenas Prácticas Implementadas

1. **Separación de Responsabilidades**
   - HTML: Estructura
   - CSS: Presentación
   - JavaScript: Comportamiento

2. **Nomenclatura Consistente**
   - IDs en camelCase: `calcularIMC`, `resultadoTxt`
   - Variables CSS en kebab-case: `--primary-gradient`

3. **Validación de Datos**
   - Verificación de valores numéricos
   - Prevención de división por cero
   - Mensajes de error claros

4. **Performance**
   - CSS Variables para evitar repetición
   - Transiciones con `transform` (GPU-accelerated)
   - Selectores eficientes

5. **Mantenibilidad**
   - Comentarios descriptivos
   - Código modular y organizado
   - Variables para valores reutilizables

---

## 🐛 Solución de Problemas

### El CSS no se aplica
- Verifica que `style.css` esté en la misma carpeta que `index.html`
- Revisa la consola del navegador para errores
- Asegúrate de que el link en el HTML sea correcto

### Los cálculos no funcionan
- Abre la consola del navegador (F12)
- Verifica que `app.js` esté cargado correctamente
- Comprueba que los IDs en HTML coincidan con los del JavaScript

### Las animaciones no se ven
- Algunos navegadores antiguos no soportan `backdrop-filter`
- Verifica que tu navegador esté actualizado
- Prueba en Chrome, Firefox o Edge modernos

---

## 📄 Licencia

Este proyecto está bajo la Licencia MIT - siéntete libre de usarlo y modificarlo.

---

## 👨‍💻 Autor

Desarrollado como proyecto educativo para aprender desarrollo web con HTML, CSS y JavaScript vanilla.

---

## 🙏 Agradecimientos

- **Google Fonts** por la tipografía Poppins
- **MDN Web Docs** por la documentación de referencia
- Comunidad de desarrolladores web por las mejores prácticas

---

**¡Disfruta calculando tu IMC con estilo! 💪✨**
