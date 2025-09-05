import { readFakeProduct } from '../utils/readFakeProduct.js';

export const getUniqueCategories = async () => {
  try {
    const products = await readFakeProduct();
    return products.reduce((acc, product) => {
      if (!acc.includes(product.category)) {
        acc.push(product.category);
      }
      return acc;
    }, []);
  } catch {
    console.log('ERROR GET UNIQUE CATEGORIES');
  }
};

console.log(await getUniqueCategories());
