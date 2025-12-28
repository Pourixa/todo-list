class switchManager {
  static switchProjects(target) {
    if (target.tagName == "DIV") {
      target.style.backgroundColor = "#fd7979";
      target.children[1].style.backgroundColor = "#fd7979";
    } else if (target.classList.contains("del")) {
      //pass
    } else {
      target.parentElement.style.backgroundColor = "#fd7979";
      target.parentElement.children[1].style.backgroundColor = "#fd7979";
    }
  }
}
export { switchManager };
