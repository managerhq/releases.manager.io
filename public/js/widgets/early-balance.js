// 26.12.18: a bank account whose first transaction was on 1 March, and a forgotten payment dated 10 January
// entered afterwards. The reader picks a date and sees the balance as it was shown before the fix and now.
//   Before: a date earlier than 1 March showed zero, as if the January payment were not there.
//   Now:    the January payment is counted on every date from 10 January.
Kit.widget("early-balance", function (root) {
  "use strict";
  var h = Kit.h, money = Kit.money;
  var frame = Kit.frame(root, "A forgotten payment, entered late");
  var dates = [
    { label: "31 December", day: 0 },
    { label: "31 January", day: 31 },
    { label: "28 February", day: 59 },
    { label: "31 March", day: 90 },
  ];
  var transactions = [
    { label: "10 January", day: 10, text: "Rent paid (entered late)", amount: -200, late: true },
    { label: "1 March", day: 60, text: "Money put into the account", amount: 1000 },
    { label: "15 March", day: 74, text: "Sale received", amount: 350 },
  ];
  var picked = 1, touched = false;

  function render() {
    var body = Kit.clear(frame.body);
    var asAt = dates[picked];

    body.appendChild(h("table",
      h("thead", h("tr", h("th", "Date"), h("th", "Transaction"), h("th.num", "Amount"))),
      h("tbody", transactions.map(function (t) {
        return h("tr" + (t.day <= asAt.day ? "" : ".text-slate-400"), h("td.whitespace-nowrap", t.label), h("td", t.text), h("td.num", money(t.amount)));
      }))));

    body.appendChild(h("div",
      h("span.widget-label", "Show the balance as at"),
      h("div.flex.flex-wrap.gap-2", dates.map(function (date, index) {
        return h("button.widget-btn" + (index === picked ? ".widget-btn-on" : ""), { type: "button", onclick: function () { picked = index; touched = true; render(); } }, date.label);
      }))));

    var now = transactions.reduce(function (sum, t) { return t.day <= asAt.day ? sum + t.amount : sum; }, 0);
    var before = asAt.day < 60 ? 0 : now;
    var wrong = before !== now;

    var panels = h("div.grid.gap-3.sm:grid-cols-2",
      h("div.widget-panel", h("div.widget-panel-title", "Before the fix"), h("div.p-3.text-2xl.font-semibold.tabular-nums" + (wrong ? ".text-rose-700" : ""), money(before))),
      h("div.widget-panel.widget-panel-now", h("div.widget-panel-title", "Now"), h("div.p-3.text-2xl.font-semibold.tabular-nums", money(now))));
    body.appendChild(panels);
    if (touched) Kit.flash(panels);

    body.appendChild(h("div.widget-say", wrong
      ? "This date is before 1 March, which used to be the account's first day. Manager acted as if nothing could have happened that early and left the January rent out."
      : asAt.day < 10
        ? "Nothing had happened yet on this date, so zero is right, before and now."
        : "From 1 March onwards the January rent was always counted. Only earlier dates were affected."));
  }

  render();
});
