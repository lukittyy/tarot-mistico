# 🔮 Tarot Místico

Tarot Místico es una aplicación web interactiva desarrollada con React que permite explorar las cartas del tarot, realizar tiradas personalizadas y guardar un historial de lecturas.

El proyecto combina una colección de 78 cartas, interpretaciones personalizadas y el consumo de una API pública para descubrir una carta del día.

## ✨ Funcionalidades

- **Colección de cartas:** visualización de los 78 arcanos del tarot.
- **Carta del día:** consulta de una carta mediante una API externa.
- **Tiradas personalizadas:** lecturas de 1, 3 o 6 cartas.
- **Tipos de lectura:** modalidad guiada y modalidad libre.
- **Interpretaciones:** mensajes personalizados según el tema, la orientación y la posición de las cartas.
- **Historial:** almacenamiento de las lecturas realizadas.
- **CRUD:** creación, visualización, modificación de reflexiones personales y eliminación de lecturas.
- **Reflexiones personales:** posibilidad de guardar y actualizar notas sobre cada lectura.
- **Navegación:** distintas páginas conectadas mediante React Router DOM.

## 🛠️ Tecnologías utilizadas

- React
- JavaScript
- Vite
- React Router DOM
- HTML5
- CSS3
- Fetch API
- LocalStorage
- i18next
- React-i18next

## 🌎 Idiomas y diseño

- Interfaz disponible en español, inglés y portugués.
- Diseño responsive, adaptable a celulares, tablets y computadoras.


## 🌐 API utilizada

El proyecto utiliza la API pública de [Taro's Tarot](https://tarostarot.com/developers) para obtener información de la carta del día.

**Endpoint utilizado:**

`https://tarostarot.com/api/v1/daily-card`

La información obtenida incluye el nombre de la carta, su imagen, orientación y significado.

La API es gratuita y no requiere una clave de acceso.

Crédito de los datos: [Taro's Tarot](https://tarostarot.com/tarot-card-data) — Licencia CC BY 4.0.

## 📂 Instalación y ejecución

Para ejecutar el proyecto localmente:

1. Clonar el repositorio:

   `git clone https://github.com/lukittyy/tarot-mistico.git`

2. Ingresar a la carpeta:

   `cd tarot-mistico`

3. Instalar las dependencias:

   `npm install`

4. Iniciar el servidor de desarrollo:

   `npm run dev`

5. Abrir en el navegador la dirección que proporciona Vite, normalmente `http://localhost:5173`.

## 📦 Compilación

Para generar la versión de producción:

`npm run build`

## 👩‍💻 Autora

Desarrollado como proyecto final del curso de React.

**Tarot Místico** 🔮

Un espacio para conectar con la intuición, explorar los mensajes de las cartas y descubrir nuevas perspectivas.
