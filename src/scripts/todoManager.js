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
}
export { TODOManager };
