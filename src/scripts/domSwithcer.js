import { manageArray } from "./arrayManager";
import { viewportManager } from "./mangeViewport";
import { sidebarProject } from "./sidebarProjects";
class switchManager {
  static #active = undefined;
  static switchProjects(target) {
    const isActive = this.#checkActive();
    if (target.tagName == "DIV") {
      target.style.backgroundColor = "#fd7979";
      target.children[1].style.backgroundColor = "#fd7979";
      if (isActive && target.id != this.#active)
        this.#switchActive(this.#active);
      this.#active = target.id;
      viewportManager.panelSelector(target.id);
    } else if (target.classList.contains("del")) {
      //pass
    } else {
      target.parentElement.style.backgroundColor = "#fd7979";
      target.parentElement.children[1].style.backgroundColor = "#fd7979";
      if (isActive && target.parentElement.id != this.#active)
        this.#switchActive(this.#active);
      this.#active = target.parentElement.id;
      viewportManager.panelSelector(target.parentElement.id);
    }
  }
  static getActiveID() {
    return this.#active;
  }
  static #checkActive() {
    if (this.#active != undefined) return true;
    else return false;
  }
  static #switchActive(id) {
    const target = document.getElementById(`${id}`);
    target.style.backgroundColor = "";
    target.children[1].style.backgroundColor = "";
  }

  static setActiveNull(id) {
    if (this.#active == `${id}`) this.#active = undefined;
  }
  static removeAddButton(id) {
    if (this.#active == `${id}`) viewportManager.clearViewport();
  }
}
export { switchManager };
