// 26.12.27: one inventory item and two customers. The reader invoices and delivers in any order and sees the
// item's quantity columns as they were before this version and as they are now.
//   One balance per customer: invoiced less delivered.
//   Before: Qty to deliver = all balances added together (so they could cancel out). No Qty to invoice column.
//   Now:    Qty to deliver = the balances above zero. Qty to invoice = the balances below zero.
Kit.widget("uninvoiced-goods", function (root) {
  "use strict";
  var h = Kit.h, qty = Kit.qty;
  var frame = Kit.frame(root, "Chairs, and two customers");
  var customers, last;

  function reset() {
    customers = [{ name: "Customer A", balance: 10 }, { name: "Customer B", balance: -4 }];
    last = null;
  }
  reset();

  function describe(customer) {
    if (customer.balance > 0) return h("span", "Invoiced, waiting for ", h("strong", qty(customer.balance)), " to be delivered");
    if (customer.balance < 0) return h("span", "Delivered, waiting for ", h("strong", qty(-customer.balance)), " to be invoiced");
    return h("span.text-slate-400", "Nothing outstanding");
  }

  function render() {
    var body = Kit.clear(frame.body);
    Kit.clear(frame.actions).appendChild(h("button.widget-btn.widget-btn-quiet", { type: "button", onclick: function () { reset(); render(); } }, "Start again"));

    body.appendChild(h("div.grid.gap-3.sm:grid-cols-2", customers.map(function (customer, index) {
      return h("div.widget-panel",
        h("div.widget-panel-title", customer.name),
        h("div.space-y-3.p-3",
          h("div", describe(customer)),
          h("div.flex.flex-wrap.gap-2",
            h("button.widget-btn", { type: "button", onclick: function () { customer.balance += 2; last = index; render(); } }, "Invoice 2 chairs"),
            h("button.widget-btn", { type: "button", onclick: function () { customer.balance -= 2; last = index; render(); } }, "Deliver 2 chairs"))));
    })));

    var total = customers.reduce(function (sum, c) { return sum + c.balance; }, 0);
    var toDeliver = customers.reduce(function (sum, c) { return sum + Math.max(0, c.balance); }, 0);
    var toInvoice = customers.reduce(function (sum, c) { return sum + Math.max(0, -c.balance); }, 0);

    var table = h("table",
      h("thead", h("tr", h("th", "The item's columns"), h("th.num", "Before"), h("th.num", "Now"))),
      h("tbody",
        h("tr", h("td", "Qty to deliver"), h("td.num", qty(total)), h("td.num.font-semibold", qty(toDeliver))),
        h("tr", h("td", "Qty to invoice"), h("td.num.text-slate-400", "no column"), h("td.num.font-semibold", qty(toInvoice)))));
    body.appendChild(table);
    if (last !== null) Kit.flash(table);

    var say;
    if (toDeliver > 0 && toInvoice > 0) say = "Before, the " + qty(toInvoice) + " delivered without an invoice were taken off the " + qty(toDeliver) + " you still owe, leaving " + qty(total) + ". Now you see both facts: " + qty(toDeliver) + " to deliver and " + qty(toInvoice) + " to invoice.";
    else if (toInvoice > 0) say = "Nothing is waiting to be delivered, but " + qty(toInvoice) + " chairs have left without an invoice. Before, that showed as a puzzling " + qty(total) + " to deliver. Now it is a clear reminder to invoice.";
    else if (toDeliver > 0) say = "Every customer has been invoiced first, so both versions agree: " + qty(toDeliver) + " chairs to deliver.";
    else say = "Everything invoiced has been delivered and everything delivered has been invoiced. Nothing to chase.";
    body.appendChild(h("div.widget-say", say));
  }

  render();
});
