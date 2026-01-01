const date = new Date();
const day = date.getDate();
const month = date.getMonth() + 1;
const year = date.getFullYear();
import { v4 as uuidv4 } from "uuid";
import { TODOManager } from "./todoManager";
import { switchManager } from "./domSwithcer";
import { manageArray } from "./arrayManager";
import { sidebarProject } from "./sidebarProjects";

class TODO {
  static makeTODO(
    Title = "Title",
    date = `${year}-${month}-${day + 1}`,
    des = "Task Description",
    prio = undefined,
    done = false,
    id = uuidv4()
  ) {
    const project = document.createElement("div");
    project.className = "project";

    // Title input
    const title = this.#makeTitle(Title);
    // Due date
    const [dueSpan, dueInput] = this.#makeDue(date);
    // Description
    const textarea = this.#makeTextarea(des);
    // Priority section
    // Icons container
    const iconsDiv = this.#makeIcons(done);
    // ID
    project.id = id;

    ////////////////////////
    title.addEventListener("blur", (e) => {
      const titleValue = TODOManager.getTitle(id);
      const [projectind, todoid] = this.#getProjectIndandTodoID(e);
      sidebarProject.updateTitle(projectind, todoid, titleValue);
    });
    /////////////////////////
    dueInput.addEventListener("blur", (e) => {
      const dueValue = TODOManager.getDue(id);
      const [projectind, todoid] = this.#getProjectIndandTodoID(e);
      sidebarProject.updateDue(projectind, todoid, dueValue);
    });
    /////////////////////////
    textarea.addEventListener("blur", (e) => {
      const desValue = TODOManager.getDes(id);
      const [projectind, todoid] = this.#getProjectIndandTodoID(e);
      sidebarProject.updateDes(projectind, todoid, desValue);
    });
    /////////////////////////
    const prioSelect = this.#makePriority(id, prio);
    prioSelect.addEventListener("click", (e) => {
      const prioValue = TODOManager.getPriority(id);
      const [projectind, todoid] = this.#getProjectIndandTodoID(e);
      sidebarProject.updateProjectPriority(projectind, todoid, prioValue);
    });
    ////////////////////

    project.append(title, dueSpan, textarea, prioSelect, iconsDiv);

    return [
      project,
      {
        title: Title,
        dueDate: date,
        des: des,
        priority: prio,
        done: done,
        id: id,
      },
    ];
  }

  static #getProjectIndandTodoID(e) {
    const projects = sidebarProject.getProjectsArray();
    const projectind = manageArray.findByID(
      projects,
      switchManager.getActiveID()
    );
    const todoid = manageArray.findByID(
      projects[projectind].todos,
      this.#findIDFromClick(e.target)
    );

    return [projectind, todoid];
  }
  static #findIDFromClick(event) {
    if (event.parentElement.className == "project")
      return event.parentElement.id;
    else return event.parentElement.parentElement.id;
  }
  static #makeTitle(Title) {
    const title = document.createElement("input");
    title.type = "text";
    title.name = "title";
    title.className = "title";
    title.setAttribute("value", Title);
    return title;
  }
  static #makeDue(date) {
    const dueSpan = document.createElement("span");
    dueSpan.textContent = "Due to : ";

    const dueInput = document.createElement("input");
    dueInput.type = "date";
    dueInput.name = "due";
    dueInput.className = "due";
    dueInput.setAttribute("value", date);

    dueSpan.appendChild(dueInput);
    return [dueSpan, dueInput];
  }
  static #makeTextarea(Description) {
    const textarea = document.createElement("textarea");
    textarea.name = "des";
    textarea.className = "des";
    textarea.textContent = Description;
    return textarea;
  }
  static #makePriority(prioid, prio) {
    const prioSelect = document.createElement("div");
    prioSelect.className = "prioslect";

    function createRadio(labelText, className) {
      const label = document.createElement("label");
      label.textContent = labelText;

      const input = document.createElement("input");
      input.type = "radio";
      input.name = prioid;
      input.className = className;
      if (labelText == prio) input.checked = true;
      prioSelect.append(label, input);
    }

    createRadio("Low", "low");
    createRadio("Medium", "med");
    createRadio("High", "high");

    return prioSelect;
  }
  static #makeIcons(done) {
    const iconsDiv = document.createElement("div");

    const checkSVG = document.createElementNS(
      "http://www.w3.org/2000/svg",
      "svg"
    );
    checkSVG.setAttribute("xmlns", "http://www.w3.org/2000/svg");
    checkSVG.setAttribute("height", "24px");
    checkSVG.setAttribute("viewBox", "0 -960 960 960");
    checkSVG.setAttribute("width", "24px");
    checkSVG.setAttribute("fill", "#000000");

    const checkPath = document.createElementNS(
      "http://www.w3.org/2000/svg",
      "path"
    );
    if (done) {
      checkPath.setAttribute(
        "d",
        "M873-88 609-352 495-238 269-464l56-58 170 170 56-56-414-414 56-58 736 736-56 56ZM269-238 43-464l56-56 170 170 56 56-56 56Zm452-226-56-56 196-196 58 54-198 198ZM607-578l-56-56 86-86 56 56-86 86Z"
      );
    } else {
      checkPath.setAttribute(
        "d",
        "M382-240 154-468l57-57 171 171 367-367 57 57-424 424Z"
      );
    }
    checkSVG.appendChild(checkPath);

    checkSVG.addEventListener("click", (e) => this.#switchDone(e));

    const deleteSVG = document.createElementNS(
      "http://www.w3.org/2000/svg",
      "svg"
    );
    deleteSVG.setAttribute("xmlns", "http://www.w3.org/2000/svg");
    deleteSVG.setAttribute("height", "24px");
    deleteSVG.setAttribute("viewBox", "0 -960 960 960");
    deleteSVG.setAttribute("width", "24px");
    deleteSVG.setAttribute("fill", "#000000");

    const deletePath = document.createElementNS(
      "http://www.w3.org/2000/svg",
      "path"
    );
    deletePath.setAttribute(
      "d",
      "M280-120q-33 0-56.5-23.5T200-200v-520h-40v-80h200v-40h240v40h200v80h-40v520q0 33-23.5 56.5T680-120H280Zm400-600H280v520h400v-520ZM360-280h80v-360h-80v360Zm160 0h80v-360h-80v360ZM280-720v520-520Z"
    );
    deleteSVG.appendChild(deletePath);
    deleteSVG.addEventListener("click", (e) => this.#delTODO(e));
    iconsDiv.append(checkSVG, deleteSVG);
    return iconsDiv;
  }
  static #switchDone(e) {
    const projects = sidebarProject.getProjectsArray();
    const projectind = manageArray.findByID(
      projects,
      switchManager.getActiveID()
    );
    let todoid;
    if (e.target.tagName == "svg") {
      todoid = e.target.parentElement.parentElement.id;
      e = e.target;
    } else {
      todoid = e.target.parentElement.parentElement.parentElement.id;
      e = e.target.parentElement;
    }

    todoid = manageArray.findByID(projects[projectind].todos, todoid);
    const state = sidebarProject.updateDone(projectind, todoid);
    if (state) {
      this.#marksasDoneIcon(e);
    } else {
      this.#markasUndoneIcon(e);
    }
  }
  static #marksasDoneIcon(e) {
    e.firstChild.setAttribute(
      "d",
      "M873-88 609-352 495-238 269-464l56-58 170 170 56-56-414-414 56-58 736 736-56 56ZM269-238 43-464l56-56 170 170 56 56-56 56Zm452-226-56-56 196-196 58 54-198 198ZM607-578l-56-56 86-86 56 56-86 86Z"
    );
  }
  static #markasUndoneIcon(e) {
    e.firstChild.setAttribute(
      "d",
      "M382-240 154-468l57-57 171 171 367-367 57 57-424 424Z"
    );
  }
  static #delTODO(e) {
    const projects = sidebarProject.getProjectsArray();
    const projectind = manageArray.findByID(
      projects,
      switchManager.getActiveID()
    );
    let todoid;
    if (e.target.tagName == "svg") {
      todoid = e.target.parentElement.parentElement.id;
    } else {
      todoid = e.target.parentElement.parentElement.parentElement.id;
    }
    const todo = document.getElementById(`${todoid}`);
    todo.remove();
    todoid = manageArray.findByID(projects[projectind].todos, todoid);
    sidebarProject.delTodo(projectind, todoid);
  }
}
export { TODO };
