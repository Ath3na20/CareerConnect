// P22: the applicant, CV and original status are static HTML.
// These decisions are temporary previews. They never contact the server.
const element = id => document.getElementById(id);
element('nav-applicants').href = element('back-link').href;
if (element('application') && element('status').textContent === 'Pending') {
  const originalNotice = element('notice').textContent;
  function showStatus(status) {
    const isPreview = status !== 'Pending';
    element('status').className = 'badge ' + status.toLowerCase();
    element('status').textContent = status;
    element('notice').textContent = isPreview
      ? 'Preview only. This decision has not been saved or sent to the applicant.'
      : originalNotice;
    element('choices').hidden = isPreview;
    element('reset').hidden = !isPreview;
  }
  element('accept').onclick = () => showStatus('Accepted');
  element('reject').onclick = () => showStatus('Rejected');
  element('reset').onclick = () => showStatus('Pending');
}
