// P21: filter the static rows that are already in the HTML.
const picker = document.getElementById('posting');
picker.value = String(exampleId);
picker.addEventListener('change', () => {
  location.href = '/company/internships/' + picker.value + '/applicants/';
});
window.addEventListener('pageshow', () => { picker.value = String(exampleId); });

const results = document.getElementById('results');
if (results && results.rows.length) {
  const rows = Array.from(results.rows);
  const tabs = document.querySelectorAll('[data-status]');
  const query = document.getElementById('query');
  let statusFilter = 'All';

  function showResults() {
    const term = query.value.trim().toLowerCase();
    const matches = rows.filter(row => {
      const state = row.querySelector('.badge').textContent;
      const name = row.querySelector('.person').textContent.toLowerCase();
      return (statusFilter === 'All' || state === statusFilter) && name.includes(term);
    });
    for (const tab of tabs) {
      tab.setAttribute('aria-pressed', String(tab.dataset.status === statusFilter));
    }
    results.replaceChildren(...matches);
    results.closest('table').hidden = matches.length === 0;
    document.querySelector('.empty').hidden = matches.length > 0;
    document.getElementById('total').textContent =
      matches.length + ' of ' + rows.length + ' applications';
  }
  for (const tab of tabs) {
    tab.addEventListener('click', () => {
      statusFilter = tab.dataset.status;
      showResults();
    });
  }
  query.addEventListener('input', showResults);
  document.getElementById('clear').addEventListener('click', () => {
    statusFilter = 'All';
    query.value = '';
    showResults();
    query.focus();
  });
  window.addEventListener('pageshow', showResults);
}
