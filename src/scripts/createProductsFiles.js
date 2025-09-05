import path from 'node:path';
import { PATH_FILES_DIR } from '../constans/products.js';
import { readFakeProduct } from '../utils/readFakeProduct.js';
import fs from 'node:fs/promises';
const createProductsFiles = async () => {
  try {
    const products = await readFakeProduct();
    for (const product of products) {
      const fileName =
        product.name.toLowerCase().split(' ').join('-') + '.json';
      await fs.writeFile(
        path.join(PATH_FILES_DIR, fileName),
        JSON.stringify(product),
        'utf-8',
      );
    }
  } catch {
    console.log('ERROR CREATE FILE');
  }
};
await createProductsFiles();
