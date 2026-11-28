import path from 'node:path';
import { readFile, writeFile } from 'node:fs/promises';

const dataFile = (name) => {
    return path.join(import.meta.dirname, 'data', `${name}.json`);
}

const readData = async (name) => {
    const data = await readFile(dataFile(name), 'utf-8');
    return JSON.parse(data);
}

const saveData = async (name, data) => {
    await writeFile(dataFile(name), JSON.stringify(data, null, 2));
}

// Returns the Next CustomerId
const getNextId = (items) => {
    if(items.length === 0) return 1;
    const ids = items.map(c => c.id);
    return Math.max(...ids) + 1;
}


// We need to export all the Util functions so they are available Globally
export default {
    getNextId,
    saveData,
    readData
}