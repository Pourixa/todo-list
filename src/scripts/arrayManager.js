class manageArray {
  static findByID(array, id) {
    let i = 0,
      searchID = undefined;
    while (id != searchID && i <= array.length) {
      searchID = array[i].id;
      i++;
    }
    if (searchID != undefined) return i - 1;
    else return false;
  }
  static delByIndex(array, ind) {
    array.splice(ind, 1);
  }
  static getAllTODOS(array) {
    let todos = [];
    for (let i = 0; i < array.length; i++) {
      for (let j = 0; j < array[i].length; j++) todos.push(array[i][j]);
    }
  }
}

export { manageArray };
