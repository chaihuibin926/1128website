const form = document.querySelector('#quote');
const result = document.querySelector('#result');
const summary = document.querySelector('#summary');
const status = document.querySelector('#status');
const query = new URLSearchParams(location.search);
for (const name of ['category', 'type']) {
  const select = form.elements.namedItem(name);
  const value = query.get(name);
  if ([...select.options].some(option => option.value === value)) select.value = value;
}
form.addEventListener('submit', event => {
  event.preventDefault();
  const values = new FormData(form);
  const labels = {company:'公司名称', email:'企业邮箱', category:'关注品类', type:'采购方式', market:'目标市场', quantity:'预计数量', notes:'型号或包装要求'};
  summary.value = ['初奈采购清单', ...Object.entries(labels).map(([name, label]) => label + '：' + (values.get(name).trim() || '—'))].join('\n');
  result.hidden = false;
  status.textContent = '';
  summary.focus();
});
document.querySelector('#copy').addEventListener('click', async () => {
  try {
    await navigator.clipboard.writeText(summary.value);
    status.textContent = '清单已复制。';
  } catch {
    summary.focus();
    summary.select();
    status.textContent = '清单已选中，可直接复制。';
  }
});
