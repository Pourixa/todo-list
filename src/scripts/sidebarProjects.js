import { switchManager } from "./domSwithcer";
import { v4 as uuidv4 } from "uuid";
import { manageArray } from "./arrayManager";
class sidebarProject {
  static #makeProjectButton = document.querySelector(".sidebar > button");
  static #projectList = document.querySelector(".projectslist > ul");
  static #projects = [];
  getProjects() {
    // with Local storage
  }
  static getProjectsArray() {
    return this.#projects;
  }
  static updateProjectPriority(ind, todoid, value) {
    this.#projects[ind].todos[todoid].priority = value;
  }
  static updateTitle(ind, todoid, value) {
    this.#projects[ind].todos[todoid].title = value;
  }
  static updateDue(ind, todoid, value) {
    this.#projects[ind].todos[todoid].dueDate = value;
  }
  static updateDes(ind, todoid, value) {
    this.#projects[ind].todos[todoid].des = value;
  }
  static updateDone(ind, todoid) {
    let value = this.#projects[ind].todos[todoid].done;
    this.#projects[ind].todos[todoid].done = !value;
    return !value;
  }
  static delTodo(ind, todoid) {
    manageArray.delByIndex(this.#projects[ind].todos, todoid);
  }
  static createProject() {
    this.#makeProjectButton.addEventListener("click", (e) => {
      const project = this.#makeProject();
      this.#projectList.appendChild(project);
    });
  }
  static #makeProject() {
    const project = document.createElement("div");
    const slider = this.#makeSliderSVG();
    const name = this.#createProjectName();
    const del = this.#createDeleteSVG();
    project.appendChild(slider);
    project.appendChild(name);
    project.appendChild(del);
    project.addEventListener("click", (e) =>
      switchManager.switchProjects(e.target)
    );
    const id = this.#addtoProjectArray(project);
    project.id = id;
    return project;
  }
  static #addtoProjectArray(project) {
    const uuid = uuidv4();
    const obj = { id: uuid, project: project, name: "Title", todos: [] };
    this.#projects.push(obj);
    return uuid;
  }
  static #makeSliderSVG() {
    const slider = document.createElementNS(
      "http://www.w3.org/2000/svg",
      "svg"
    );
    const sliderPath = document.createElementNS(
      "http://www.w3.org/2000/svg",
      "path"
    );
    sliderPath.setAttribute(
      "d",
      "M120-120v-80h720v80H120Zm0-320v-80h720v80H120Zm0-320v-80h720v80H120Z"
    );
    slider.setAttribute("height", "24px");
    slider.setAttribute("viewBox", "0 -960 960 960");
    slider.setAttribute("width", "24px");
    slider.setAttribute("fill", "#000000");
    slider.appendChild(sliderPath);
    return slider;
  }
  static #createProjectName() {
    const name = document.createElement("input");
    name.type = "text";
    name.name = "title";
    name.setAttribute("value", "Title");
    name.textContent = "Title";
    name.addEventListener("blur", (e) => {
      const value = e.target.value;
      this.#updateName(e.target.parentElement.id, value);
    });
    return name;
  }
  static #updateName(projectID, value) {
    const projects = sidebarProject.getProjectsArray();
    const projectind = manageArray.findByID(projects, projectID);
    this.#projects[projectind].name = value;
  }
  static #createDeleteSVG() {
    const del = document.createElementNS("http://www.w3.org/2000/svg", "svg");
    const delPath = document.createElementNS(
      "http://www.w3.org/2000/svg",
      "path"
    );
    delPath.setAttribute(
      "d",
      "M280-120q-33 0-56.5-23.5T200-200v-520h-40v-80h200v-40h240v40h200v80h-40v520q0 33-23.5 56.5T680-120H280Zm400-600H280v520h400v-520ZM360-280h80v-360h-80v360Zm160 0h80v-360h-80v360ZM280-720v520-520Z"
    );
    del.setAttribute("height", "24px");
    del.setAttribute("viewBox", "0 -960 960 960");
    del.setAttribute("width", "24px");
    del.setAttribute("fill", "#000000");
    del.classList.add("del");
    delPath.classList.add("del");
    del.appendChild(delPath);
    del.addEventListener("click", (e) =>
      this.#delProject(e.target.parentElement)
    );
    return del;
  }
  static #delProject(targetParent) {
    if (targetParent.parentElement.tagName == "UL") {
      targetParent.remove();
      //delete from array
      manageArray.delByIndex(
        this.#projects,
        manageArray.findByID(this.#projects, targetParent.id)
      );
      switchManager.removeAddButton(targetParent.id);
      switchManager.setActiveNull(targetParent.id);
    } else {
      targetParent.parentElement.remove();
      //delete from array
      manageArray.delByIndex(
        this.#projects,
        manageArray.findByID(this.#projects, targetParent.parentElement.id)
      );
      switchManager.removeAddButton(targetParent.parentElement.id);
      switchManager.setActiveNull(targetParent.parentElement.id);
    }
  }
  static addTODOToProject(id, todoObj) {
    this.#projects[manageArray.findByID(this.#projects, id)].todos.push(
      todoObj
    );
  }
}

export { sidebarProject };
