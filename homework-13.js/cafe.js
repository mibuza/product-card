class Drink {
  #temperature;

  constructor(name, size, price, temperature) {
    this.name = name;
    this.size = size;
    this.price = price;
    this.#temperature = temperature;

    if (new.target === Drink) {
      throw new Error("Нельзя создать экземпляр абстрактного класса Drink.");
    }
  }
    
  getInformation() {
    return `Напиток: ${this.name}, размер: ${this.size}, цена: ${this.price} руб., температура: ${this.#temperature}°C`;
  }
  getTemperature() {
    return this.#temperature;
  }
  setTemperature(value) {
    if (value < 0 || value > 100) {
      console.log("Ошибка: температура должна быть в диапазоне от 0 до 100 градусов.");
      return;
    }
    this.#temperature = value;
  }
  #prepareDrink() {
    console.log(`Приготовление напитка: ${this.name}`);
  } 
  serveDrink() {
    this.#prepareDrink();
    console.log(`Подача напитка: ${this.name}`);
  }
}

class Coffee extends Drink {
  constructor(name, size, price, temperature, beanType) {
    super(name, size, price, temperature);
    this.beanType = beanType;
  }
}

class Tea extends Drink {
  constructor(name, size, price, temperature, teaType) {
    super(name, size, price, temperature);
    this.teaType = teaType;
  }
}

class Lemonade extends Drink {
  constructor(name, size, price, temperature, flavor) {
    super(name, size, price, temperature);
    this.flavor = flavor;
  }
}

class Cafe {
  constructor(name, location) {
    this.name = name;
    this.location = location;
  }
  getInformation() {
    return `Кафе: ${this.name}, расположение: ${this.location}`;
  }
  orderDrink(drink) {
    drink.serveDrink();
  }
}
const coffee = new Coffee("капучино", "средний", 1500, 60, "арабика");
const tea = new Tea("чай", "маленький", 500, 90, "зеленый");
const lemonade = new Lemonade("лимонад", "большой", 1000, 5, "лимон");
const cafe = new Cafe("Кофейня", "ул. Ленина, 10");
cafe.orderDrink(coffee);
cafe.orderDrink(tea);
cafe.orderDrink(lemonade);
Object.preventExtensions(coffee);