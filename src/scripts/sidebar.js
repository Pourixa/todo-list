class sidebarProjects {
  getProjects() {
    // with Local storage
  }
  makeProject(name) {
    const project = document.createElement("div");
    const slider = this.makeSliderSVG();
  }
  makeSliderSVG() {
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
}
