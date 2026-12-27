// 26.12.15: one user logged in on three devices. The reader changes or resets the password, or logs out,
// and sees which devices stay logged in, before this version and now.
//   Change password (on the office computer): before, every device stayed in. Now only the office computer does.
//   Reset a forgotten password: before, every device stayed in. Now none does.
//   Log out on the laptop: the laptop is logged out either way. Before, a copy of its login kept working.
Kit.widget("sessions", function (root) {
  "use strict";
  var h = Kit.h, t = Kit.t;
  var frame = Kit.frame(root, t("You are logged in on three devices"));
  var devices = [t("Office computer"), t("Laptop"), t("Phone")];
  var actions = [
    { label: t("Change password on the office computer"), before: [true, true, true], now: [true, false, false],
      say: t("The office computer, where you made the change, stays logged in. The laptop and the phone must log in again with the new password. Before, they simply carried on.") },
    { label: t("Reset a forgotten password"), before: [true, true, true], now: [false, false, false],
      say: t("Every device must log in again with the new password. Before, a device that was already logged in was not affected by the reset at all.") },
    { label: t("Log out on the laptop"), before: [true, false, true], now: [true, false, true], copy: true,
      say: t("The laptop is logged out either way, and your other devices are left alone. The difference is behind the scenes: before, the laptop only forgot its login, and a copy of that login would still have been accepted. Now the login itself is cancelled.") },
  ];
  var picked = null;

  function list(states, copyWorks) {
    return h("div.space-y-2.p-3",
      devices.map(function (name, index) {
        return h("div.flex.items-center.justify-between.gap-3", h("span", name), h("span.pill.pill-" + (states[index] ? "good" : "off"), states[index] ? t("Logged in") : t("Logged out")));
      }),
      copyWorks === undefined ? null : h("div.flex.items-center.justify-between.gap-3.border-t.border-slate-100.pt-2", h("span", t("A copy of the laptop's login")), h("span.pill.pill-" + (copyWorks ? "bad" : "good"), copyWorks ? t("Still works") : t("Refused"))));
  }

  function render() {
    var body = Kit.clear(frame.body);
    Kit.clear(frame.actions);
    if (picked !== null) frame.actions.appendChild(h("button.widget-btn.widget-btn-quiet", { type: "button", onclick: function () { picked = null; render(); } }, t("Start again")));

    body.appendChild(h("div",
      h("span.widget-label", t("What do you do?")),
      h("div.flex.flex-wrap.gap-2", actions.map(function (action, index) {
        return h("button.widget-btn" + (index === picked ? ".widget-btn-on" : ""), { type: "button", onclick: function () { picked = index; render(); } }, action.label);
      }))));

    var action = picked === null ? null : actions[picked];
    var all = [true, true, true];
    var panels = h("div.grid.gap-3.sm:grid-cols-2",
      h("div.widget-panel", h("div.widget-panel-title", t("Before")), list(action ? action.before : all, action && action.copy ? true : undefined)),
      h("div.widget-panel.widget-panel-now", h("div.widget-panel-title", t("Now")), list(action ? action.now : all, action && action.copy ? false : undefined)));
    body.appendChild(panels);
    if (action) Kit.flash(panels);

    body.appendChild(h("div.widget-say", action ? action.say : t("Pick one of the three to see what happens to each device.")));
  }

  render();
});
