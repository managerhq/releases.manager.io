// 26.12.27: one sales order. The reader says what has happened to it and sees the old Delivery Status column
// beside the new Status column.
//   Before: Delivered once nothing was reserved any more, which was true from the start for an order
//           without inventory items. Pending otherwise. No Cancelled.
//   Now:    Cancelled if cancelled. With inventory items: Completed once invoiced or delivered, whichever
//           comes first. Without: Completed once invoiced. Pending otherwise.
Kit.widget("order-status", function (root) {
  "use strict";
  var h = Kit.h;
  var frame = Kit.frame(root, "One sales order");
  var state;

  function reset() { state = { goods: true, invoiced: false, delivered: false, cancelled: false }; }
  reset();

  function toggle(label, key, disabled) {
    return h("button.widget-btn" + (state[key] && !disabled ? ".widget-btn-on" : ""), { type: "button", disabled: disabled, "aria-pressed": String(Boolean(state[key])), onclick: function () { state[key] = !state[key]; render(); } }, (state[key] && !disabled ? "✓ " : "") + label);
  }

  function pill(text) {
    var kind = text === "Pending" ? "wait" : text === "Cancelled" ? "off" : "good";
    return h("span.pill.pill-" + kind, text);
  }

  function render() {
    var body = Kit.clear(frame.body);
    Kit.clear(frame.actions).appendChild(h("button.widget-btn.widget-btn-quiet", { type: "button", onclick: function () { reset(); render(); } }, "Start again"));

    body.appendChild(h("div",
      h("span.widget-label", "The order is for"),
      h("div.flex.flex-wrap.gap-2",
        h("button.widget-btn" + (state.goods ? ".widget-btn-on" : ""), { type: "button", onclick: function () { state.goods = true; render(); } }, "10 chairs (an inventory item)"),
        h("button.widget-btn" + (!state.goods ? ".widget-btn-on" : ""), { type: "button", onclick: function () { state.goods = false; state.delivered = false; render(); } }, "10 hours of consulting"))));

    body.appendChild(h("div",
      h("span.widget-label", "What has happened"),
      h("div.flex.flex-wrap.gap-2",
        toggle("Invoiced", "invoiced"),
        toggle("Delivered", "delivered", !state.goods),
        toggle("Cancelled", "cancelled"))));

    var before = state.goods ? (state.invoiced || state.delivered ? "Delivered" : "Pending") : "Delivered";
    var now = state.cancelled ? "Cancelled"
      : state.goods ? (state.invoiced || state.delivered ? "Completed" : "Pending")
      : (state.invoiced ? "Completed" : "Pending");

    body.appendChild(h("div.grid.gap-3.sm:grid-cols-2",
      h("div.widget-panel", h("div.widget-panel-title", "Before: Delivery Status"), h("div.p-3", pill(before))),
      h("div.widget-panel.widget-panel-now", h("div.widget-panel-title", "Now: Status"), h("div.p-3", pill(now)))));

    var say;
    if (state.cancelled) say = "A cancelled order now says so. Before, it was shown like any other order.";
    else if (!state.goods && !state.invoiced) say = "There is nothing to deliver, so the old column called this order Delivered the moment it was created. Now it stays Pending until you invoice it.";
    else if (!state.goods) say = "Invoiced in full, so the order is Completed.";
    else if (!state.invoiced && !state.delivered) say = "Nothing has happened yet. The chairs are reserved for this customer and the order is waiting for you.";
    else if (state.invoiced && state.delivered) say = "Invoiced and delivered. Nothing left to do.";
    else if (state.invoiced) say = "The order has done its job. The chairs still to be handed over are now in Qty to deliver for this customer. The old column said Delivered, which they were not.";
    else say = "The order has done its job. The chairs still to be billed are now in Qty to invoice for this customer.";
    body.appendChild(h("div.widget-say", say));
  }

  render();
});
