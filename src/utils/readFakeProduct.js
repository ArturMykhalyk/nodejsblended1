import fs from 'node:fs/promises';
import { PATH_DB } from '../constans/products.js';
export const readFakeProduct = async () => {
  try {
    const data = await fs.readFile(PATH_DB, 'utf-8');
    return JSON.parse(data || '[]');
  } catch {
    console.log('ERROR READ');
    return [];
  }
};
