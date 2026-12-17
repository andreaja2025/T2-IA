# Mía Gastos — Semana 1

Maqueta navegable del asistente de gastos de Andrea Arias, preparada para la
entrega de la Semana 1 del Trayecto 2.

## Abrir y recorrer

Abre `index.html` en un navegador. No requiere instalación, servidor, claves ni
conexión a un modelo. Usa las pestañas para recorrer los estados o inicia el
flujo con la pregunta de ejemplo:

1. Vacío: conversación inicial y pregunta sugerida.
2. Cargando: espera simulada.
3. Respuesta: respuesta de ejemplo con recibo identificado como fuente.
4. Error: respuesta honesta cuando no hay datos para respaldar una afirmación.
5. Atención humana: salida dirigida a Andrea Arias.

La conversación y el recibo son datos ficticios para la maqueta. La interfaz
avisa que utiliza IA, explica sus límites y señala que sus respuestas deben
verificarse contra la fuente.

La identidad visual usa una paleta ciruela, coral y cian, con Mía como un
personaje original inspirado en un recibo animado. La ilustración es vectorial
y está integrada en el HTML; los detalles flotantes y la animación se crean
con CSS y respetan la preferencia del navegador por reducir el movimiento.
Al pasar el cursor o enfocar el personaje, Mía saluda. Al desplazarte, una
versión compacta la acompaña por las secciones y actualiza su mensaje según la
zona visible.

## Decisiones de diseño

- La respuesta se limita a datos que pueda respaldar con un recibo; si no hay
  evidencia, no presenta una suposición como un hecho.
- El aviso de uso y límites aparece junto al título, antes de la conversación.
- La opción de revisión humana permanece visible y nombra a Andrea Arias.
- Es una maqueta de una sola sesión: no solicita ni almacena información de
  varios usuarios.

## Revisión

Revisión de recorrido realizada el 16 de diciembre de 2026:

- “Ver recibo” podía hacer pensar que se abría un archivo. Lo cambié por
  “Ver detalle” y el enlace lleva a la ficha ficticia que respalda la respuesta.
- El indicador “01 / 04” no cambiaba al recorrer los estados. Ahora el número
  se actualiza para los cinco estados.
- La espera del estado de carga era breve. Ahora dura 1,8 segundos y también
  puede abrirse desde la navegación.

## Entrega

El archivo `evidencia-semana-1-andrea.zip` contiene la maqueta y sus instrucciones.
El repositorio está en <https://github.com/andreaja2025/T2-IA>.

La lista de decisiones de uso responsable de la Semana 2 está en
[`evidencia-semana-2-andrea.md`](evidencia-semana-2-andrea.md) y en el archivo
`evidencia-semana-2-andrea.zip`.
