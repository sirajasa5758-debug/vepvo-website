document.getElementById("year").textContent = new Date().getFullYear();

// Keep outbound purchase links opening safely in a new tab.
document.querySelectorAll('a[target="_blank"]').forEach((link) => {
  link.setAttribute("rel", "noopener noreferrer");
});
