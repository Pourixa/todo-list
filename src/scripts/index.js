import "../style.css";
import { sidebarProject } from "./sidebarProjects";
(function () {
  const DATE = new Date();
  const today = DATE.toLocaleDateString();
  const date = document.querySelector(".date");
  date.innerHTML = today;
})();
sidebarProject.getProjects();
sidebarProject.showProjects();
sidebarProject.createProject();
