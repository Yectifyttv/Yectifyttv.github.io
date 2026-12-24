// THE TABS AT THE TOP OF EVERY PAGE
//
// To add a new tab:
//   1. Make a new page on GitHub, such as games.html.
//      (Copy everything in projects.html, then change the words.)
//   2. Add a line for it to this list. Every page updates by itself.

const pages = [
  { name: "Home",     file: "index.html" },
  { name: "Projects", file: "projects.html" },
  { name: "Electronics", file: "projects.html" },
  { name: "Downloads", file: "projects.html" },
];

// Work out which page we're on, so its tab can be highlighted.
const currentFile = location.pathname.split("/").pop() || "index.html";

// Build one link for each page in the list.
const menu = document.querySelector("#menu");
menu.textContent = "";
for (const page of pages) {
  const link = document.createElement("a");
  link.href = page.file;
  link.textContent = page.name;
  if (page.file === currentFile) link.setAttribute("aria-current", "page");
  menu.append(link);
}
