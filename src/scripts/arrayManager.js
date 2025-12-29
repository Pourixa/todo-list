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
}

export { manageArray };
