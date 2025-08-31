// JavaScript source code
// Simple section switching (keeps behaviour of your original single-file page)
document.addEventListener('DOMContentLoaded', () => {
    const navItems = document.querySelectorAll('.nav-item');
    const sections = document.querySelectorAll('.section');

    function showSection(id) {
        sections.forEach(sec => sec.classList.remove('active'));
        const target = document.getElementById(id);
        if (target) target.classList.add('active');
    }

    navItems.forEach(item => {
        item.addEventListener('click', function () {
            showSection(this.dataset.section);
            // Optional: you can also update URL hash if you want
            // location.hash = this.dataset.section;
        });
    });

    // Optional: support URL hash to open a section directly
    const hash = location.hash.replace('#', '');
    if (hash) showSection(hash);
});

/* 
  FUTURE: When you add your .NET API, replace the static project list in HTML
  by fetching from API here. Example (pseudocode):
  
  fetch('/api/projects')
    .then(r => r.json())
    .then(data => renderProjects(data));

  Keep that code inside DOMContentLoaded or a separate function.
*/
