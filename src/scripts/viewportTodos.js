const date = new Date();
const day = date.getDate();
const month = date.getMonth() + 1;
const year = date.getFullYear();

class TODO {
  static makeTODO(
    Title = "Title",
    date = `${year}-${month}-${day + 1}`,
    des = "Task Description",
    prio = undefined
  ) {
    const project = document.createElement("div");
    project.className = "project";

    // Title input
    const title = this.#makeTitle(Title);
    // Due date
    const dueSpan = this.#makeDue(date);
    // Description
    const textarea = this.#makeTextarea(des);

    // Priority section
    const prioSelect = this.#makePriority(prio);

    // Icons container
    const iconsDiv = this.#makeIcons();
    // Assemble project
    project.append(title, dueSpan, textarea, prioSelect, iconsDiv);

    return project;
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
    return dueSpan;
  }
  static #makeTextarea(Description) {
    const textarea = document.createElement("textarea");
    textarea.name = "des";
    textarea.className = "des";
    textarea.textContent = Description;
    return textarea;
  }
  static #makePriority(Priority) {
    if (Priority == undefined) {
      const prioSelect = document.createElement("div");
      prioSelect.className = "prioslect";

      function createRadio(labelText, className) {
        const label = document.createElement("label");
        label.textContent = labelText;

        const input = document.createElement("input");
        input.type = "radio";
        input.name = "prio";
        input.className = className;

        prioSelect.append(label, input);
      }

      createRadio("Low", "low");
      createRadio("Medium", "med");
      createRadio("High", "high");
      return prioSelect;
    } else {
      // add logic here
    }
  }
  static #makeIcons() {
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
    checkPath.setAttribute(
      "d",
      "M382-240 154-468l57-57 171 171 367-367 57 57-424 424Z"
    );
    checkSVG.appendChild(checkPath);

    checkSVG.addEventListener("click", (e) => this.#markAsDone(e));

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
  static #markAsDone(event) {
    //somthing here
  }
  static #delTODO(event) {
    // somthing here
  }
}

export { TODO };
