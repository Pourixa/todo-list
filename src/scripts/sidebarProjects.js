import { switchManager } from "./domSwithcer";
import { v4 as uuidv4 } from "uuid";
import { manageArray } from "./arrayManager";
import { storageManager } from "./managelocalstorage";
class sidebarProject {
  static #makeProjectButton = document.querySelector(".sidebar > button");
  static #projectList = document.querySelector(".projectslist > ul");
  static #projects = [];

  static getProjects() {
    const projects = storageManager.getProjectsfromStorage();
    if (projects != null) this.#projects = projects;
    else this.#projects = [];
  }
  static getProjectsArray() {
    return this.#projects;
  }
  static updateProjectPriority(ind, todoid, value) {
    this.#projects[ind].todos[todoid].priority = value;
    storageManager.saveProjectstoStorage(this.#projects);
  }
  static updateTitle(ind, todoid, value) {
    this.#projects[ind].todos[todoid].title = value;
    storageManager.saveProjectstoStorage(this.#projects);
  }
  static updateDue(ind, todoid, value) {
    this.#projects[ind].todos[todoid].dueDate = value;
    storageManager.saveProjectstoStorage(this.#projects);
  }
  static updateDes(ind, todoid, value) {
    this.#projects[ind].todos[todoid].des = value;
    storageManager.saveProjectstoStorage(this.#projects);
  }
  static updateDone(ind, todoid) {
    let value = this.#projects[ind].todos[todoid].done;
    this.#projects[ind].todos[todoid].done = !value;
    storageManager.saveProjectstoStorage(this.#projects);
    return !value;
  }
  static delTodo(ind, todoid) {
    manageArray.delByIndex(this.#projects[ind].todos, todoid);
    storageManager.saveProjectstoStorage(this.#projects);
  }
  static createProject() {
    this.#makeProjectButton.addEventListener("click", (e) => {
      const project = this.#makeProject();
      this.#projectList.appendChild(project);
    });
  }
  static showProjects() {
    for (let i = 0; i < this.#projects.length; i++) {
      const project = this.#makeProjectsFromObj(this.#projects[i]);
      this.#projectList.appendChild(project);
    }
  }
  static #makeProjectsFromObj(item) {
    const project = document.createElement("div");
    const slider = this.#makeSliderSVG();
    const name = this.#createProjectName(item.name);
    const del = this.#createDeleteSVG();
    project.appendChild(slider);
    project.appendChild(name);
    project.appendChild(del);
    project.addEventListener("click", (e) =>
      switchManager.switchProjects(e.target)
    );
    const id = item.id;
    project.id = id;
    return project;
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
    const id = this.#addtoProjectArray();
    project.id = id;
    return project;
  }
  static #addtoProjectArray() {
    const uuid = uuidv4();
    const obj = { id: uuid, name: "Title", todos: [] };
    this.#projects.push(obj);
    storageManager.saveProjectstoStorage(this.#projects);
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
  static #createProjectName(Name = "Title") {
    const name = document.createElement("input");
    name.type = "text";
    name.name = Name;
    name.setAttribute("value", Name);
    name.textContent = Name;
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
    storageManager.saveProjectstoStorage(this.#projects);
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
    storageManager.saveProjectstoStorage(this.#projects);
  }
  static addTODOToProject(id, todoObj) {
    this.#projects[manageArray.findByID(this.#projects, id)].todos.push(
      todoObj
    );
    storageManager.saveProjectstoStorage(this.#projects);
  }
}

export { sidebarProject };
