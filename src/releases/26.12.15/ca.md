---
title: "Inicis de sessió més segurs, i els programes atrafegats alenteixen menys Manager"
description: "Tancar la sessió i canviar la contrasenya ara arriben a tots els dispositius on teniu la sessió iniciada. I quan un altre programa envia a Manager una allau de peticions, ara aquestes peticions fan torn, de manera que les persones que fan servir Manager s'han d'esperar menys."
strings:
  "A copy of the laptop's login": "Una còpia de la sessió del portàtil"
  "Before": "Abans"
  "Change password on the office computer": "Canviar la contrasenya a l'ordinador de l'oficina"
  "Every device must log in again with the new password. Before, a device that was already logged in was not affected by the reset at all.": "Tots els dispositius han de tornar a iniciar la sessió amb la contrasenya nova. Abans, el restabliment no afectava gens un dispositiu que ja tenia la sessió iniciada."
  "Laptop": "Portàtil"
  "Log out on the laptop": "Tancar la sessió al portàtil"
  "Logged in": "Sessió iniciada"
  "Logged out": "Sessió tancada"
  "Now": "Ara"
  "Office computer": "Ordinador de l'oficina"
  "Phone": "Telèfon"
  "Pick one of the three to see what happens to each device.": "Trieu una de les tres opcions per veure què passa amb cada dispositiu."
  "Refused": "Rebutjada"
  "Reset a forgotten password": "Restablir una contrasenya oblidada"
  "Start again": "Torna a començar"
  "Still works": "Encara funciona"
  "The laptop is logged out either way, and your other devices are left alone. The difference is behind the scenes: before, the laptop only forgot its login, and a copy of that login would still have been accepted. Now the login itself is cancelled.": "Al portàtil la sessió es tanca en tots dos casos, i els altres dispositius no es toquen. La diferència és entre bastidors: abans, el portàtil només oblidava la seva sessió, i una còpia d'aquella sessió encara s'hauria acceptat. Ara es cancel·la la sessió mateixa."
  "The office computer, where you made the change, stays logged in. The laptop and the phone must log in again with the new password. Before, they simply carried on.": "L'ordinador de l'oficina, on heu fet el canvi, manté la sessió iniciada. El portàtil i el telèfon han de tornar a iniciar la sessió amb la contrasenya nova. Abans, simplement continuaven com si res."
  "What do you do?": "Què feu?"
  "You are logged in on three devices": "Teniu la sessió iniciada en tres dispositius"
labels:
  "Logout": "Tancar la sessió"
sourceHash: "3e71089c334a"
---
Tres millores per a les empreses que fan servir Manager en línia: l'edició al núvol i l'edició de servidor. Dues fan més segur el vostre inici de sessió. L'altra fa que les persones s'hagin d'esperar menys mentre altres programes treballen de valent amb Manager.

## Canviar la contrasenya tanca la sessió als altres dispositius

El motiu habitual per canviar una contrasenya és la sospita que algú altre la coneix. Fins ara, canviar-la no feia res amb qui ja tenia la sessió iniciada. Simplement, continuava dins.

A partir d'aquesta versió:

- **Canvieu la contrasenya** i se us tanca la sessió a tot arreu on la teníeu oberta, tret del dispositiu on heu fet el canvi, que la manté iniciada.
- **Restabliu una contrasenya oblidada** i se us tanca la sessió a tot arreu. Torneu a iniciar la sessió amb la contrasenya nova.

Proveu-ho:

<div data-widget="sessions"></div>

| Què feu | Els altres dispositius abans | Els altres dispositius ara |
|---|---|---|
| Canvieu la contrasenya | Mantenen la sessió iniciada | Sessió tancada |
| Restabliu una contrasenya oblidada | Mantenen la sessió iniciada | Sessió tancada |

::: action
No heu de configurar res. Només tingueu present que, després de canviar la contrasenya, haureu de tornar a iniciar la sessió als altres dispositius.
:::

## Tancar la sessió la tanca de debò

L'opció `Logout` ara cancel·la la vostra sessió al mateix Manager, i no només al navegador que feu servir.

Abans, el navegador oblidava que teníeu la sessió iniciada, però Manager encara hauria acceptat aquella mateixa sessió si algú hagués aconseguit copiar-la. Calia esforç i mala intenció, però en un ordinador compartit o prestat és justament el que voleu descartar. Ara queda descartat: un cop tanqueu la sessió, aquella sessió s'ha acabat a tot arreu.

## Els programes atrafegats alenteixen menys Manager

Moltes empreses connecten altres programes a Manager: una botiga en línia que crea factures, un script que importa transaccions bancàries durant la nit. Aquests programes poden enviar peticions molt més de pressa del que una persona fa clic.

Han canviat dues coses perquè les persones que treballen a Manager ho notin menys:

- **Les peticions dels programes fan torn.** Quan un programa n'envia més de les que el servidor pot atendre alhora, les peticions sobrants s'esperen en una cua curta. El programa simplement rep les respostes una mica més tard. Les persones que fan servir Manager en un navegador no s'esperen en aquesta cua.
- **Els programes es reconeixen més de pressa.** Comprovar una contrasenya és lent expressament, per frenar qui intenti endevinar-la. Abans, un programa passava per aquesta comprovació a cada petició. Ara Manager recorda un programa que ja ha deixat entrar, de manera que la comprovació es fa una sola vegada. Les contrasenyes incorrectes es continuen comprovant del tot, cada vegada.

**Per què és important:** una importació nocturna o una integració molt activa no hauria de ser mai el motiu pel qual la pantalla us va lenta.

::: note Per a desenvolupadors
Envieu unes quantes peticions alhora, no centenars. Si Manager respon que està massa ocupat (estat ``429``), espereu un segon i torneu a enviar la petició. Consulteu [la guia de l'API](https://guides.manager.io/admin/api/).
:::
