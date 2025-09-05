import { readFakeProduct } from '../utils/readFakeProduct.js';

const getTotalPrice = async () => {
  try {
    const products = await readFakeProduct();
    if (products.length === 0) return '0 products';
    return products.reduce((total, product) => {
      return total + Number(product.price);
    }, 0);
  } catch {
    console.log('ERROR GET TOTAL PRICE');
  }
};
console.log(await getTotalPrice());
