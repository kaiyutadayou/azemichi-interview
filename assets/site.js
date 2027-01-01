(function () {
  var interviews = Array.isArray(window.AZEMICHI_INTERVIEWS) ? window.AZEMICHI_INTERVIEWS : [];

  function escapeHtml(value) {
    return String(value == null ? "" : value)
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;")
      .replace(/'/g, "&#39;");
  }

  function formatDate(value) {
    if (!value) return "";
    var parts = String(value).split("-");
    if (parts.length !== 3) return value;
    return parts[0] + "年" + Number(parts[1]) + "月" + Number(parts[2]) + "日";
  }

  function card(article) {
    return (
      '<a class="article-card" href="' + escapeHtml(article.href || "#") + '">' +
        (article.image ? '<img class="article-thumb" src="' + escapeHtml(article.image) + '" alt="" loading="lazy">' : '') +
        '<div class="article-card-text"><div class="article-meta">' +
          (article.categoryLabel ? '<span class="tag">' + escapeHtml(article.categoryLabel) + "</span>" : "") +
          (article.date ? "<span>" + escapeHtml(formatDate(article.date)) + "</span>" : "") +
        "</div>" +
        "<h3>" + escapeHtml(article.title) + "</h3>" +
        
        "</div></a>"
    );
  }

  function renderList(elementId, emptyId, items) {
    var list = document.getElementById(elementId);
    var empty = document.getElementById(emptyId);
    if (!list) return;
    list.innerHTML = items.map(card).join("");
    if (empty) empty.hidden = items.length > 0;
  }

  renderList("latest-list", "latest-empty", interviews.slice(0, 3));
  renderList("article-list", "article-empty", interviews);

  var buttons = document.querySelectorAll("[data-filter]");
  buttons.forEach(function (button) {
    button.addEventListener("click", function () {
      buttons.forEach(function (item) { item.classList.remove("is-active"); });
      button.classList.add("is-active");
      var filter = button.getAttribute("data-filter");
      var items = filter === "all"
        ? interviews
        : interviews.filter(function (article) { return article.category === filter; });
      renderList("article-list", "article-empty", items);
    });
  });
})();

document.querySelectorAll('.site-search').forEach(f=>{f.addEventListener('submit',e=>{e.preventDefault();const q=f.querySelector('input').value.trim().toLowerCase();document.querySelectorAll('.article-card').forEach(c=>{c.style.display=!q||c.textContent.toLowerCase().includes(q)?'':'none'});});});

const q=new URLSearchParams(location.search).get('q');if(q){document.querySelectorAll('.article-card').forEach(c=>{c.style.display=c.textContent.toLowerCase().includes(q.toLowerCase())?'':'none'});const i=document.querySelector('.site-search input');if(i)i.value=q;}
