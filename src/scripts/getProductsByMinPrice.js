import { readFakeProduct } from '../utils/readFakeProduct.js';

const getProductsByMinPrice = async (min) => {
  try {
    const products = await readFakeProduct();
    console.log(products);

    console.log(
      'min',
      products.filter((profuct) => profuct.price >= min),
    );
    return products.filter((profuct) => profuct.price >= min);
  } catch {
    console.log('ERROR GET BY MIN');
  }
};
getProductsByMinPrice(500);
