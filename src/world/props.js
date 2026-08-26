/* Emberveil — Props (stub for compatibility) */
const Props = {
  list: [],
  
  add(prop) {
    this.list.push(prop);
  },
  
  remove(index) {
    this.list.splice(index, 1);
  }
};
