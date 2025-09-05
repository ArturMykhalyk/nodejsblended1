import { readFakeProduct } from '../utils/readFakeProduct.js';
import { getUniqueCategories } from './getUniqueCategories.js';

const groupProductsByCategories = async () => {
  try {
    const products = await readFakeProduct();
    const categories = await getUniqueCategories();
    return categories.reduce((grouped, category) => {
      grouped[category] = products
        .filter((product) => product.category === category)
        .map((product) => product.name);
      return grouped;
    }, {});
  } catch {
    console.log('ERROR GROUP PRODUCTS');
  }
};
console.log(await groupProductsByCategories());
