# Semana 2 de IA · Trayecto 2

## Lista de decisiones de uso responsable aplicada a Mía Gastos

**Responsable:** Andrea Arias
**Proyecto:** Mía Gastos
**Fecha:** 16 de diciembre de 2026
**Repositorio:** https://github.com/andreaja2025/T2-IA

Mía Gastos es una maqueta navegable, no un asistente conectado a un modelo. Las
decisiones siguientes describen lo que esta versión hace hoy y qué condición
debe cumplirse antes de conectar IA. Así se puede comprobar la evidencia sin
confundir una regla de diseño con una función que todavía no existe.

| Situación | Decisión concreta | Comprobación en esta versión |
|---|---|---|
| **Dato privado** | No pedir ni enviar datos personales. La maqueta no ofrece un campo para escribir preguntas, no llama a un modelo ni guarda conversaciones; solo muestra una pregunta y un recibo ficticios. El control para hablar con Andrea abre una pantalla local y no envía mensajes. Antes de integrar un modelo, bloquear el envío de correos, celulares y números de documento sin ocultarlos primero. | En `index.html`, la conversación está formada por ejemplos fijos y se indica que no se comparten datos. En `script.js` no hay llamadas de red ni almacenamiento. La pantalla de Andrea confirma que no envía mensajes ni comparte datos. **La detección y ocultamiento automático aún no están implementados**, porque no existe envío de texto. |
| **Respuesta sesgada** | No inferir ni etiquetar a una persona por su nombre, género, origen o por lo que compra. Limitar las afirmaciones a datos verificables del recibo; si el recibo no respalda una conclusión, decirlo y no inventarla. | La única respuesta de ejemplo comunica comercio, fecha y total del recibo ficticio. Para una pregunta sin recibo, Mía dice que no puede confirmar el gasto y que prefiere no inventar un monto. No hay perfilado ni respuesta generada a partir de atributos personales. |
| **Recomendación de alto impacto** | Mía no recomienda ni decide sobre créditos, inversiones, deudas u otras decisiones financieras importantes. Si se solicita ese tipo de orientación, no dar una instrucción personalizada y dirigir a la persona a revisión humana. | El aviso junto al título dice que Mía no da asesoría financiera y no reemplaza a una persona. “Pedir revisión a Andrea” abre la pantalla de atención humana. Como la maqueta no acepta preguntas libres, todavía no detecta automáticamente una solicitud de alto impacto ni la deriva según su contenido. |

## Casos de comprobación

1. **Privacidad:** recorrer la conversación y abrir “Hablar con Andrea”. Resultado
   esperado: solo aparecen datos ficticios; no hay campo para introducir datos,
   solicitud de red ni envío de mensajes.
2. **Sesgo:** revisar la respuesta al recibo y la pregunta sin recibo. Resultado
   esperado: se informan únicamente datos del recibo; cuando falta evidencia,
   Mía lo reconoce en vez de atribuir una causa o característica a una persona.
3. **Alto impacto:** leer el aviso y abrir “Pedir revisión a Andrea”. Resultado
   esperado: se informa que no es asesoría financiera y se ofrece revisión
   humana, sin presentar una decisión financiera como recomendación.

**Límite de la evidencia:** estos controles corresponden a una maqueta con
contenido estático. Antes de habilitar texto libre o un modelo, deben añadirse y
probarse el ocultamiento de datos privados, la respuesta ante solicitudes
sesgadas y la derivación de consultas de alto impacto. La maqueta no afirma que
esas comprobaciones automáticas ya estén operativas.
