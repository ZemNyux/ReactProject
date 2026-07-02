export class Category {
  constructor(id, name, description) {
    this.id = id;
    this.name = name;
    this.description = description;
  }
}

export class Product {
  constructor(id, name, price, categoryId, description) {
    this.id = id;
    this.name = name;
    this.price = price;
    this.categoryId = categoryId;
    this.description = description;
    this.kind = "product";
  }

  getLabel() {
    return this.name;
  }
}

export class TrackProduct extends Product {
  constructor(id, name, price, categoryId, description, embed) {
    super(id, name, price, categoryId, description);
    this.embed = embed;
    this.kind = "track";
  }

  getLabel() {
    return `${this.name} / playable`;
  }
}

export class WearProduct extends Product {
  constructor(id, name, price, categoryId, description, sizes) {
    super(id, name, price, categoryId, description);
    this.sizes = sizes;
    this.kind = "wear";
  }

  getLabel() {
    return `${this.name} / sizes ${this.sizes.join(", ")}`;
  }
}

export class Cart {
  constructor(items = []) {
    this.items = items;
  }

  total() {
    return this.items.reduce((sum, item) => sum + item.price * item.quantity, 0);
  }
}

export class Order {
  constructor(customer, items) {
    this.id = crypto.randomUUID();
    this.customer = customer;
    this.items = items;
    this.createdAt = new Date().toISOString();
    this.status = "created";
  }
}
