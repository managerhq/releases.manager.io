// 26.12.27: one inventory item and two customers. The reader invoices and delivers in any order and sees the
// item's quantity columns as they were before this version and as they are now.
//   One balance per customer: invoiced less delivered.
//   Before: Qty to deliver = all balances added together (so they could cancel out). No Qty to invoice column.
//   Now:    Qty to deliver = the balances above zero. Qty to invoice = the balances below zero.
Kit.widget("uninvoiced-goods", function (root) {
  "use strict";
  var h = Kit.h, qty = Kit.qty, t = Kit.t;
  var frame = Kit.frame(root, t("Chairs, and two customers"));
  var customers, last;

  function reset() {
    customers = [{ name: t("Customer A"), balance: 10 }, { name: t("Customer B"), balance: -4 }];
    last = null;
  }
  reset();

  function describe(customer) {
    if (customer.balance > 0) return h("span", t("Invoiced, waiting for {0} to be delivered", qty(customer.balance)));
    if (customer.balance < 0) return h("span", t("Delivered, waiting for {0} to be invoiced", qty(-customer.balance)));
    return h("span.text-slate-400", t("Nothing outstanding"));
  }

  function render() {
    var body = Kit.clear(frame.body);
    Kit.clear(frame.actions).appendChild(h("button.widget-btn.widget-btn-quiet", { type: "button", onclick: function () { reset(); render(); } }, t("Start again")));

    body.appendChild(h("div.grid.gap-3.sm:grid-cols-2", customers.map(function (customer, index) {
      return h("div.widget-panel",
        h("div.widget-panel-title", customer.name),
        h("div.space-y-3.p-3",
          h("div", describe(customer)),
          h("div.flex.flex-wrap.gap-2",
            h("button.widget-btn", { type: "button", onclick: function () { customer.balance += 2; last = index; render(); } }, t("Invoice 2 chairs")),
            h("button.widget-btn", { type: "button", onclick: function () { customer.balance -= 2; last = index; render(); } }, t("Deliver 2 chairs")))));
    })));

    var total = customers.reduce(function (sum, c) { return sum + c.balance; }, 0);
    var toDeliver = customers.reduce(function (sum, c) { return sum + Math.max(0, c.balance); }, 0);
    var toInvoice = customers.reduce(function (sum, c) { return sum + Math.max(0, -c.balance); }, 0);

    var table = h("table",
      h("thead", h("tr", h("th", t("The item's columns")), h("th.num", t("Before")), h("th.num", t("Now")))),
      h("tbody",
        h("tr", h("td", t("Qty to deliver")), h("td.num", qty(total)), h("td.num.font-semibold", qty(toDeliver))),
        h("tr", h("td", t("Qty to invoice")), h("td.num.text-slate-400", t("no column")), h("td.num.font-semibold", qty(toInvoice)))));
    body.appendChild(table);
    if (last !== null) Kit.flash(table);

    var say;
    if (toDeliver > 0 && toInvoice > 0) say = t("Before, the {0} delivered without an invoice were taken off the {1} you still owe, leaving {2}. Now you see both facts: {1} to deliver and {0} to invoice.", qty(toInvoice), qty(toDeliver), qty(total));
    else if (toInvoice > 0) say = t("Nothing is waiting to be delivered, but {0} chairs have left without an invoice. Before, that showed as a puzzling {1} to deliver. Now it is a clear reminder to invoice.", qty(toInvoice), qty(total));
    else if (toDeliver > 0) say = t("Every customer has been invoiced first, so both versions agree: {0} chairs to deliver.", qty(toDeliver));
    else say = t("Everything invoiced has been delivered and everything delivered has been invoiced. Nothing to chase.");
    body.appendChild(h("div.widget-say", say));
  }

  render();
});
