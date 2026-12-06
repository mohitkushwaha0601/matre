const search = document.querySelector('#topic');
const subject = document.querySelector('#subject');
const statusLine = document.querySelector('#status');
const reset = document.querySelector('#reset');
const sections = Array.from(document.querySelectorAll('.group'), group => ({
  group,
  name: group.querySelector('h3').textContent,
  entries: Array.from(group.querySelectorAll('li'), item => ({
    item,
    text: Array.from(item.querySelector('a').children, el => el.textContent).join(' ').toLowerCase()
  }))
}));

function filterLibrary() {
  const query = search.value.trim().toLowerCase();
  let count = 0;
  for (const { group, name, entries } of sections) {
    let visible = 0;
    for (const { item, text } of entries) {
      item.hidden = (subject.value !== '' && subject.value !== name) ||
        !(name.toLowerCase() + ' ' + text).includes(query);
      if (!item.hidden) visible++;
    }
    group.hidden = visible === 0;
    count += visible;
  }
  reset.hidden = !query && !subject.value;
  statusLine.textContent = reset.hidden ? '' : count ?
    count + (count === 1 ? ' study found' : ' studies found') :
    'No studies match. Try a broader term or browse all topics.';
}

document.querySelector('#filters').hidden = false;
document.querySelector('#find').href = '#topic';
search.addEventListener('input', filterLibrary);
subject.addEventListener('change', filterLibrary);
function clearFilters() {
  search.value = '';
  subject.value = '';
  filterLibrary();
}

reset.addEventListener('click', () => {
  clearFilters();
  search.focus();
});

document.querySelector('a[href="#conflict-studies"]')?.addEventListener('click', clearFilters);
window.addEventListener('pageshow', filterLibrary);

const masthead = document.querySelector('.mast');
const compactMast = document.querySelector('.compact-mast');

function updateMasthead() {
  compactMast.inert = masthead.getBoundingClientRect().bottom > 44;
}

window.addEventListener('scroll', updateMasthead, { passive: true });
window.addEventListener('resize', updateMasthead);
window.addEventListener('pageshow', updateMasthead);
updateMasthead();

const revision = document.querySelector('#revision');

function openLinkedRevision() {
  if (location.hash === '#revision') revision.open = true;
}

window.addEventListener('hashchange', openLinkedRevision);
openLinkedRevision();
