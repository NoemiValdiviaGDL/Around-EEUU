export default class Section {
  constructor({ data, renderer }, containerSelector) {
    this._renderedItems = data;
    this._renderer = renderer;
    this._container = document.querySelector(containerSelector);
  }
  setItems(items) {
    this._renderedItems = items;
  }
  addItem(element) {
    this._container.prepend(element);
  }
  clear() {
    this._container.innerHTML = "";
  }
  renderItems() {
    this.clear();
    this._renderedItems.forEach((item) => {
      const element = this._renderer(item);
      this.addItem(element);
    });
  }
}
