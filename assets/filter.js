// Runs the Outlet and Topic filters in the browser, since this copy has no Drupal server.
(function () {
  var form = document.querySelector('.views-exposed-form');
  var outlet = form.elements['field_outlet_target_id'], topic = form.elements['field_topic_target_id'];
  var rows = [].slice.call(document.querySelectorAll('.view-content tbody tr'));
  var count = document.querySelector('.filter-count');
  function label(s) { return s.value === 'All' ? null : s.options[s.selectedIndex].text.trim(); }
  function cell(r, c) { return r.querySelector('.views-field-field-' + c).textContent.trim(); }
  function run() {
    var o = label(outlet), t = label(topic), n = 0;
    rows.forEach(function (r) {
      var show = (!o || cell(r, 'outlet') === o) && (!t || cell(r, 'topic') === t);
      r.hidden = !show; if (show) n++;
    });
    count.textContent = n ? 'Showing ' + n + ' of ' + rows.length + ' stories' : 'No stories match these filters.';
  }
  var q = new URLSearchParams(location.search);
  [outlet, topic].forEach(function (s) { var v = q.get(s.name); if (v && [].some.call(s.options, function (x) { return x.value === v; })) s.value = v; });
  form.addEventListener('submit', function (e) {
    e.preventDefault(); run();
    try { history.replaceState(null, '', '?' + new URLSearchParams(new FormData(form))); } catch (x) {}
  });
  run();
})();
