import { createFakeProduct } from '../utils/createFakeProduct.js';
import { readFakeProduct } from '../utils/readFakeProduct.js';
import { writeFakeProduct } from '../utils/writeFakeProduct.js';

const generateFakeProduct = async (n) => {
  try {
    const data = await readFakeProduct();
    for (let i = 0; i < n; i++) {
      data.push(createFakeProduct());
    }
    await writeFakeProduct(data);
  } catch {
    console.log('ERROR CREATE FAKE');
  }
};

generateFakeProduct(2);
