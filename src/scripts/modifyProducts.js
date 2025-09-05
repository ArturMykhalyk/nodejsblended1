import { readFakeProduct } from '../utils/readFakeProduct.js';
import { writeFakeProduct } from '../utils/writeFakeProduct.js';

const modifyProducts = async () => {
  try {
    const products = await readFakeProduct();
    const modified = products.map(({ description, ...rest }) => rest);
    console.log(modified);
    await writeFakeProduct(modified);
  } catch {
    console.log('ERROR MODIFY PRODUCTS');
  }
};

await modifyProducts();
