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
    for (let i = 0; i < array[ind].todos.length; i++) {
      const [todo, _] = TODO.makeTODO(
        array[ind].todos[i].title,
        array[ind].todos[i].dueDate,
        array[ind].todos[i].des,
        array[ind].todos[i].priority,
        array[ind].todos[i].done,
        array[ind].todos[i].id
      );
      this.#viewport.appendChild(todo);
    }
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
