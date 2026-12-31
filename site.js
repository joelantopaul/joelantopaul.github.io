const dialog = document.querySelector('dialog');
const pre = dialog.querySelector('pre');
const copy = document.querySelector('#copy');
for (const button of document.querySelectorAll('[data-cite]')) {
  button.addEventListener('click', () => {
    pre.textContent = document.getElementById(button.dataset.cite).content.textContent.trim();
    copy.textContent = 'Copy citation';
    dialog.showModal();
  });
}
dialog.addEventListener('click',event => {
  const r = dialog.getBoundingClientRect();
  if (event.clientX < r.left || event.clientX > r.right ||
      event.clientY < r.top || event.clientY > r.bottom) dialog.close();
});
copy.onclick = async () => {
  try {
    await navigator.clipboard.writeText(pre.textContent);
    copy.textContent = 'Copied';
  } catch {
    const selection = getSelection();
    const range = document.createRange();
    range.selectNodeContents(pre);
    selection.removeAllRanges();
    selection.addRange(range);
    copy.textContent = document.execCommand('copy') ? 'Copied' : 'Citation selected for copying';
  }
};
