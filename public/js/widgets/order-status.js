// 26.12.27: one sales order. The reader says what has happened to it and sees the old Delivery Status column
// beside the new Status column.
//   Before: Delivered once nothing was reserved any more, which was true from the start for an order
//           without inventory items. Pending otherwise. No Cancelled.
//   Now:    Cancelled if cancelled. With inventory items: Completed once invoiced or delivered, whichever
//           comes first. Without: Completed once invoiced. Pending otherwise.
Kit.widget("order-status", function (root) {
  "use strict";
  var h = Kit.h, t = Kit.t;
  var frame = Kit.frame(root, t("One sales order"));
  var state;

  function reset() { state = { goods: true, invoiced: false, delivered: false, cancelled: false }; }
  reset();

  function toggle(label, key, disabled) {
    return h("button.widget-btn" + (state[key] && !disabled ? ".widget-btn-on" : ""), { type: "button", disabled: disabled, "aria-pressed": String(Boolean(state[key])), onclick: function () { state[key] = !state[key]; render(); } }, (state[key] && !disabled ? "✓ " : "") + label);
  }

  var PILLS = { pending: ["wait", t("Pending")], delivered: ["good", t("Delivered")], completed: ["good", t("Completed")], cancelled: ["off", t("Cancelled")] };
  function pill(status) { return h("span.pill.pill-" + PILLS[status][0], PILLS[status][1]); }

  function render() {
    var body = Kit.clear(frame.body);
    Kit.clear(frame.actions).appendChild(h("button.widget-btn.widget-btn-quiet", { type: "button", onclick: function () { reset(); render(); } }, t("Start again")));

    body.appendChild(h("div",
      h("span.widget-label", t("The order is for")),
      h("div.flex.flex-wrap.gap-2",
        h("button.widget-btn" + (state.goods ? ".widget-btn-on" : ""), { type: "button", onclick: function () { state.goods = true; render(); } }, t("10 chairs (an inventory item)")),
        h("button.widget-btn" + (!state.goods ? ".widget-btn-on" : ""), { type: "button", onclick: function () { state.goods = false; state.delivered = false; render(); } }, t("10 hours of consulting")))));

    body.appendChild(h("div",
      h("span.widget-label", t("What has happened")),
      h("div.flex.flex-wrap.gap-2",
        toggle(t("Invoiced"), "invoiced"),
        toggle(t("Delivered"), "delivered", !state.goods),
        toggle(t("Cancelled"), "cancelled"))));

    var before = state.goods ? (state.invoiced || state.delivered ? "delivered" : "pending") : "delivered";
    var now = state.cancelled ? "cancelled"
      : state.goods ? (state.invoiced || state.delivered ? "completed" : "pending")
      : (state.invoiced ? "completed" : "pending");

    body.appendChild(h("div.grid.gap-3.sm:grid-cols-2",
      h("div.widget-panel", h("div.widget-panel-title", t("Before: Delivery Status")), h("div.p-3", pill(before))),
      h("div.widget-panel.widget-panel-now", h("div.widget-panel-title", t("Now: Status")), h("div.p-3", pill(now)))));

    var say;
    if (state.cancelled) say = t("A cancelled order now says so. Before, it was shown like any other order.");
    else if (!state.goods && !state.invoiced) say = t("There is nothing to deliver, so the old column called this order Delivered the moment it was created. Now it stays Pending until you invoice it.");
    else if (!state.goods) say = t("Invoiced in full, so the order is Completed.");
    else if (!state.invoiced && !state.delivered) say = t("Nothing has happened yet. The chairs are reserved for this customer and the order is waiting for you.");
    else if (state.invoiced && state.delivered) say = t("Invoiced and delivered. Nothing left to do.");
    else if (state.invoiced) say = t("The order has done its job. The chairs still to be handed over are now in Qty to deliver for this customer. The old column said Delivered, which they were not.");
    else say = t("The order has done its job. The chairs still to be billed are now in Qty to invoice for this customer.");
    body.appendChild(h("div.widget-say", say));
  }

  render();
});
