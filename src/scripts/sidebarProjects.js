class sidebarProject {
  getProjects() {
    // with Local storage
  }
  static createProject() {
    makeProjectButton = document.querySelector(".sidebar > button");
    makeProjectButton.addEventListener("click", (e) => this.#makeProject());
  }
  static #makeProject(Name = "Title") {
    const project = document.createElement("div");
    const slider = this.#makeSliderSVG();
    const name = this.#createProjectName(Name);
    const del = this.#createDeleteSVG();
    project.appendChild(slider);
    project.appendChild(name);
    project.appendChild(del);
    return project;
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
  static #createProjectName(Name) {
    const name = document.createElement("input");
    name.type = "text";
    name.textContent = Name;
    return name;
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
    del.appendChild(delPath);
    del.addEventListener("click", (e) => this.#delProject(e));
    return del;
  }
  static #delProject(event) {
    // delete project
  }
}

export { sidebarProject };
