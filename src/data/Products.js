// src/data/products.js

const rawData = [
  // Cart 1
  {
    id: 168,
    title: "Charger SXT RWD",
    price: 32999.99,
    category: "vehicle",
    thumbnail:
      "https://cdn.dummyjson.com/products/images/vehicle/Charger%20SXT%20RWD/thumbnail.png",
  },
  {
    id: 78,
    title: "Apple MacBook Pro 14 Inch",
    price: 1999.99,
    category: "laptops",
    thumbnail:
      "https://cdn.dummyjson.com/products/images/laptops/Apple%20MacBook%20Pro%2014%20Inch%20Space%20Grey/thumbnail.png",
  },
  {
    id: 183,
    title: "Green Oval Earring",
    price: 24.99,
    category: "jewellery",
    thumbnail:
      "https://cdn.dummyjson.com/products/images/womens-jewellery/Green%20Oval%20Earring/thumbnail.png",
  },
  {
    id: 100,
    title: "Apple Airpods",
    price: 129.99,
    category: "accessories",
    thumbnail:
      "https://cdn.dummyjson.com/products/images/mobile-accessories/Apple%20Airpods/thumbnail.png",
  },

  // Cart 2
  {
    id: 144,
    title: "Cricket Helmet",
    price: 44.99,
    category: "sports",
    thumbnail:
      "https://cdn.dummyjson.com/products/images/sports-accessories/Cricket%20Helmet/thumbnail.png",
  },
  {
    id: 124,
    title: "iPhone X",
    price: 899.99,
    category: "smartphones",
    thumbnail:
      "https://cdn.dummyjson.com/products/images/smartphones/iPhone%20X/thumbnail.png",
  },
  {
    id: 148,
    title: "Golf Ball",
    price: 9.99,
    category: "sports",
    thumbnail:
      "https://cdn.dummyjson.com/products/images/sports-accessories/Golf%20Ball/thumbnail.png",
  },
  {
    id: 122,
    title: "iPhone 6",
    price: 299.99,
    category: "smartphones",
    thumbnail:
      "https://cdn.dummyjson.com/products/images/smartphones/iPhone%206/thumbnail.png",
  },

  // Cart 3
  {
    id: 98,
    title: "Rolex Submariner Watch",
    price: 13999.99,
    category: "watches",
    thumbnail:
      "https://cdn.dummyjson.com/products/images/mens-watches/Rolex%20Submariner%20Watch/thumbnail.png",
  },
  {
    id: 125,
    title: "Oppo A57",
    price: 249.99,
    category: "smartphones",
    thumbnail:
      "https://cdn.dummyjson.com/products/images/smartphones/Oppo%20A57/thumbnail.png",
  },
  {
    id: 55,
    title: "Egg Slicer",
    price: 6.99,
    category: "kitchen",
    thumbnail:
      "https://cdn.dummyjson.com/products/images/kitchen-accessories/Egg%20Slicer/thumbnail.png",
  },
  {
    id: 62,
    title: "Ice Cube Tray",
    price: 5.99,
    category: "kitchen",
    thumbnail:
      "https://cdn.dummyjson.com/products/images/kitchen-accessories/Ice%20Cube%20Tray/thumbnail.png",
  },

  // Cart 4
  {
    id: 187,
    title: "Golden Shoes Woman",
    price: 49.99,
    category: "shoes",
    thumbnail:
      "https://cdn.dummyjson.com/products/images/womens-shoes/Golden%20Shoes%20Woman/thumbnail.png",
  },
  {
    id: 40,
    title: "Strawberry",
    price: 3.99,
    category: "groceries",
    thumbnail:
      "https://cdn.dummyjson.com/products/images/groceries/Strawberry/thumbnail.png",
  },
  {
    id: 156,
    title: "Green and Black Glasses",
    price: 34.99,
    category: "sunglasses",
    thumbnail:
      "https://cdn.dummyjson.com/products/images/sunglasses/Green%20and%20Black%20Glasses/thumbnail.png",
  },

  // Cart 5
  {
    id: 108,
    title: "iPhone 12 Silicone Case",
    price: 29.99,
    category: "accessories",
    thumbnail:
      "https://cdn.dummyjson.com/products/images/mobile-accessories/iPhone%2012%20Silicone%20Case%20with%20MagSafe%20Plum/thumbnail.png",
  },
  {
    id: 138,
    title: "Baseball Ball",
    price: 8.99,
    category: "sports",
    thumbnail:
      "https://cdn.dummyjson.com/products/images/sports-accessories/Baseball%20Ball/thumbnail.png",
  },
  {
    id: 157,
    title: "Party Glasses",
    price: 19.99,
    category: "sunglasses",
    thumbnail:
      "https://cdn.dummyjson.com/products/images/sunglasses/Party%20Glasses/thumbnail.png",
  },
  {
    id: 8,
    title: "Dior J'adore",
    price: 89.99,
    category: "fragrances",
    thumbnail:
      "https://cdn.dummyjson.com/products/images/fragrances/Dior%20J'adore/thumbnail.png",
  },

  // Extra to reach 30+
  {
    id: 80,
    title: "Huawei Matebook X Pro",
    price: 1399.99,
    category: "laptops",
    thumbnail:
      "https://cdn.dummyjson.com/products/images/laptops/Huawei%20Matebook%20X%20Pro/thumbnail.png",
  },
  {
    id: 172,
    title: "Blue Women's Handbag",
    price: 49.99,
    category: "bags",
    thumbnail:
      "https://cdn.dummyjson.com/products/images/womens-bags/Blue%20Women's%20Handbag/thumbnail.png",
  },
  {
    id: 97,
    title: "Rolex Datejust",
    price: 10999.99,
    category: "watches",
    thumbnail:
      "https://cdn.dummyjson.com/products/images/mens-watches/Rolex%20Datejust/thumbnail.png",
  },
  {
    id: 117,
    title: "Sportbike Motorcycle",
    price: 7499.99,
    category: "motorcycle",
    thumbnail:
      "https://cdn.dummyjson.com/products/images/motorcycle/Sportbike%20Motorcycle/thumbnail.png",
  },
  {
    id: 6,
    title: "Calvin Klein CK One",
    price: 49.99,
    category: "fragrances",
    thumbnail:
      "https://cdn.dummyjson.com/products/images/fragrances/Calvin%20Klein%20CK%20One/thumbnail.png",
  },
  {
    id: 18,
    title: "Cat Food",
    price: 8.99,
    category: "groceries",
    thumbnail:
      "https://cdn.dummyjson.com/products/images/groceries/Cat%20Food/thumbnail.png",
  },
];

export default rawData;
