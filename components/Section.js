export default class Section {
  constructor({ data, rendered }, containerSelector) {
    this._renderedItems = data;
    this._rendered = rendered;
    this._container = document.querySelector(containerSelector);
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
      this._rendered(item);
    });
  }
}
