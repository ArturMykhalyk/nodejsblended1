import fs from 'node:fs/promises';
import { PATH_DB } from '../constans/products.js';
export const writeFakeProduct = async (updatedProducts) => {
  try {
    const data = JSON.stringify(updatedProducts);
    await fs.writeFile(PATH_DB, data, 'utf-8');
  } catch {
    console.log('ERROR WRITE');
  }
};
