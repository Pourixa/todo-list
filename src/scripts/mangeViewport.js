import { sidebarProject } from "./sidebarProjects";
import { manageArray } from "./arrayManager";
import { TODO } from "./viewportTodos";
class viewportManager {
  static #viewport = document.querySelector(".viewport");
  static panelSelector(id) {
    this.clearViewport();
    if (id == undefined) this.#showUpcoming();
    else {
      this.#createMakeTODOButton(id);
      this.#showTODOS(id);
    }
  }
  static #showUpcoming() {}
  static #showTODOS(id) {
    const array = sidebarProject.getProjectsArray();
    const ind = manageArray.findByID(array, id);
  }
  static #createMakeTODOButton(id) {
    const button = document.createElement("button");
    button.className = "addtodo";
    button.textContent = "ADD TODO";
    button.style.minWidth = "283px";
    button.style.minHeight = "202px";
    button.id = id;
    button.addEventListener("click", (e) => {
      const [todo, todoObj] = TODO.makeTODO();
      this.#viewport.appendChild(todo);
      sidebarProject.addTODOToProject(id, todoObj);
    });
    this.#viewport.appendChild(button);
  }
  static clearViewport() {
    this.#viewport.innerHTML = "";
  }
}

export { viewportManager };
