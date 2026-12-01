# SueldoRD

Aplicación web educativa para estimar el **sueldo neto mensual y anual**, así como las deducciones de referencia de **AFP (2.87%)** y **ARS / SFS (3.04%)** en República Dominicana.

## 🌐 Demo en línea
- **GitHub Pages:** (https://natanael-cr.github.io/sueldord-web/)

## ✨ Secciones y funcionalidades
- **Inicio (`index.html`):** Calculadora interactiva en tiempo real que calcula montos mensuales y proyecciones anuales a 12 meses (sueldo bruto, sueldo neto, AFP, ARS/SFS, total de descuentos y porcentaje descontado), además de aceptar montos enviados desde el catálogo vía parámetro URL (`?salario=...`).
- **Guía y Tabla (`about.html`):** Explicación de conceptos clave (salario bruto vs. neto, AFP y ARS/SFS) y tablas comparativas mensuales y anuales de escenarios salariales.
- **Catálogo (`catalog.html`):** Visualización de escenarios salariales estructurados en **XML** (con validación **DTD** y transformación **XSLT**, incluyendo respaldo embebido para apertura local) con envío directo a la calculadora.
- **FAQ (`faq.html`):** Respuestas a preguntas frecuentes sobre nómina, pagos quincenales, proyecciones anuales y conceptos variables.
- **Beneficios (`beneficios.html`):** Información general sobre conceptos laborales como salario de navidad, vacaciones, AFP y ARS/SFS.
- **Metodología (`metodologia.html`):** Detalle transparente de fórmulas, porcentajes referenciales y alcances no incluidos en el cálculo base.
- **Contacto (`contact.html`):** Información de contacto y formulario con validación en el cliente.

## 🛠️ Tecnologías utilizadas
- **HTML5** para la estructura semántica de las páginas.
- **CSS3** (variables globales, Flexbox, Grid y diseño responsive con menú desplegable en móvil y tablas desplazables en pantallas pequeñas).
- **JavaScript** para lógica de cálculo, validación de formularios, interacción del menú móvil y carga/transformación del catálogo.
- **XML, DTD y XSLT** para el modelado, validación y presentación de los escenarios salariales.

## 📌 Alcance y aviso legal
Este proyecto tiene fines **estrictamente académicos e informativos**. Los cálculos son orientativos y no sustituyen una liquidación formal de nómina ni contemplan topes cotizables, retenciones de Impuesto Sobre la Renta (ISR), horas extras, comisiones o normativas actualizadas.

## 🎓 Contexto académico
- **Autor:** Natanael Cuello Reyes
- **Asignatura:** Diseño de Páginas y Aplicaciones Web I
- **Institución:** Universidad Católica Tecnológica de Barahona (UCATEBA)
