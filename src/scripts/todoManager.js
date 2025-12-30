class TODOManager {
  static getPriority(todoid) {
    const todos = document.getElementsByName(todoid);
    {
      for (let j = 0; j <= 2; j++) {
        if (todos[j].checked) {
          return todos[j].previousElementSibling.textContent;
        }
      }
    }
  }
  static getTitle(todoid) {
    const title = document.getElementById(todoid).firstChild;
    {
      return title.value;
    }
  }
  static getDue(todoid) {
    const due = document.getElementById(todoid).children[1].lastChild;
    {
      return due.value;
    }
  }
  static getDes(todoid) {
    const due = document.getElementById(todoid).children[2];
    {
      return due.value;
    }
  }
}
export { TODOManager };
