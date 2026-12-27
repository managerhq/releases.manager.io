---
title: "Inicios de sesión más seguros, y los programas muy activos frenan menos a Manager"
description: "Cerrar sesión y cambiar la contraseña ahora llegan a todos los dispositivos en los que tiene la sesión iniciada. Y cuando otro programa le envía a Manager una avalancha de solicitudes, esas solicitudes ahora esperan su turno, así que las personas que usan Manager sufren menos demoras."
strings:
  "A copy of the laptop's login": "Una copia del inicio de sesión de la laptop"
  "Before": "Antes"
  "Change password on the office computer": "Cambiar la contraseña en la computadora de la oficina"
  "Every device must log in again with the new password. Before, a device that was already logged in was not affected by the reset at all.": "Todos los dispositivos deben volver a iniciar sesión con la nueva contraseña. Antes, a un dispositivo que ya tenía la sesión iniciada el restablecimiento no le afectaba en absoluto."
  "Laptop": "Laptop"
  "Log out on the laptop": "Cerrar sesión en la laptop"
  "Logged in": "Sesión iniciada"
  "Logged out": "Sesión cerrada"
  "Now": "Ahora"
  "Office computer": "Computadora de la oficina"
  "Phone": "Teléfono"
  "Pick one of the three to see what happens to each device.": "Elija una de las tres opciones para ver qué pasa con cada dispositivo."
  "Refused": "Rechazada"
  "Reset a forgotten password": "Restablecer una contraseña olvidada"
  "Start again": "Empezar de nuevo"
  "Still works": "Sigue funcionando"
  "The laptop is logged out either way, and your other devices are left alone. The difference is behind the scenes: before, the laptop only forgot its login, and a copy of that login would still have been accepted. Now the login itself is cancelled.": "La sesión de la laptop se cierra en ambos casos, y sus otros dispositivos no se tocan. La diferencia está tras bambalinas: antes, la laptop solo olvidaba su inicio de sesión, y una copia de ese inicio de sesión se habría seguido aceptando. Ahora se cancela el inicio de sesión mismo."
  "The office computer, where you made the change, stays logged in. The laptop and the phone must log in again with the new password. Before, they simply carried on.": "La computadora de la oficina, donde usted hizo el cambio, sigue con la sesión iniciada. La laptop y el teléfono deben volver a iniciar sesión con la nueva contraseña. Antes, simplemente seguían como si nada."
  "What do you do?": "¿Qué hace usted?"
  "You are logged in on three devices": "Tiene la sesión iniciada en tres dispositivos"
labels:
  "Logout": "Cerrar sesión"
sourceHash: "3e71089c334a"
---
Tres mejoras para los negocios que usan Manager en línea: la edición en la nube y la edición para servidor. Dos hacen más seguro su inicio de sesión. La otra hace que las personas sufran menos demoras mientras otros programas tienen ocupado a Manager.

## Cambiar la contraseña cierra la sesión en sus otros dispositivos

El motivo habitual para cambiar una contraseña es la sospecha de que alguien más la conoce. Hasta ahora, cambiarla no hacía nada con quien ya tenía la sesión iniciada. Simplemente seguía dentro.

A partir de esta versión:

- **Cambie su contraseña** y se cerrará su sesión en todos los demás dispositivos. El dispositivo en el que hizo el cambio sigue con la sesión iniciada.
- **Restablezca una contraseña olvidada** y se cerrará su sesión en todos los dispositivos. Vuelva a iniciar sesión con la nueva contraseña.

Pruébelo:

<div data-widget="sessions"></div>

| Usted hace esto | Los demás dispositivos antes | Los demás dispositivos ahora |
|---|---|---|
| Cambia su contraseña | Siguen con la sesión iniciada | Sesión cerrada |
| Restablece una contraseña olvidada | Siguen con la sesión iniciada | Sesión cerrada |

::: action
No hay nada que configurar. Solo tenga en cuenta que deberá volver a iniciar sesión en sus otros dispositivos después de cambiar la contraseña.
:::

## Cerrar sesión cierra la sesión de verdad

`Logout` ahora cancela su inicio de sesión en el propio Manager, no solo en el navegador que está usando.

Antes, el navegador olvidaba que usted había iniciado sesión, pero Manager habría seguido aceptando ese mismo inicio de sesión si alguien hubiera logrado copiarlo. Eso requería esfuerzo y mala intención, pero en una computadora compartida o prestada es justo lo que uno quiere descartar. Ahora queda descartado: en cuanto cierra sesión, ese inicio de sesión deja de valer en todas partes.

## Los programas muy activos frenan menos a Manager

Muchos negocios conectan otros programas a Manager: una tienda en línea que crea facturas, un script que importa transacciones bancarias durante la noche. Estos programas pueden enviar solicitudes mucho más rápido de lo que una persona hace clic.

Cambiaron dos cosas para que quienes trabajan en Manager lo noten menos:

- **Las solicitudes de los programas esperan su turno.** Cuando un programa envía más de lo que el servidor puede atender a la vez, las solicitudes sobrantes esperan en una fila corta. El programa simplemente recibe sus respuestas un poco más tarde. Las personas que usan Manager en un navegador no esperan en esa fila.
- **Los programas se reconocen más rápido.** Comprobar una contraseña es lento a propósito, para frenar a quien intente adivinarla. Antes, un programa pasaba por esa comprobación en cada solicitud. Ahora Manager recuerda a un programa al que ya dejó entrar, así que la comprobación se hace una sola vez. Las contraseñas incorrectas se siguen comprobando por completo, todas las veces.

**Por qué importa:** una importación nocturna o una integración muy activa nunca deberían ser la razón de que su pantalla se sienta lenta.

::: note Para desarrolladores
Envíe unas pocas solicitudes a la vez, no cientos. Si Manager responde que está demasiado ocupado (estado ``429``), espere un segundo y envíe la solicitud de nuevo. Consulte [la guía de la API](https://guides.manager.io/admin/api/).
:::
