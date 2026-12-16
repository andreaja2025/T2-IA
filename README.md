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

## Decisiones de diseño

- La respuesta se limita a datos que pueda respaldar con un recibo; si no hay
  evidencia, no presenta una suposición como un hecho.
- El aviso de uso y límites aparece junto al título, antes de la conversación.
- La opción de revisión humana permanece visible y nombra a Andrea Arias.
- Es una maqueta de una sola sesión: no solicita ni almacena información de
  varios usuarios.

## Prueba con otro equipo

La prueba con otro equipo todavía está pendiente. No se inventaron participantes
ni observaciones. Antes de entregar, recorre la maqueta con otro equipo y
completa en `index.html` el registro de prueba: equipo/fecha, qué resultó
confuso y qué cambio hiciste a partir de ese comentario.

En esta adaptación ya se separaron los estados, se añadió una fuente explícita
a la respuesta de ejemplo, se hizo visible el error honesto y se dejó clara la
salida hacia Andrea. Estos son cambios de la adaptación, no resultados
atribuidos a una prueba que aún no se ha realizado.

## Entrega

El archivo `evidencia-semana-1-andrea.zip` contiene la maqueta y sus instrucciones.
El repositorio está en <https://github.com/andreaja2025/T2-IA>.
