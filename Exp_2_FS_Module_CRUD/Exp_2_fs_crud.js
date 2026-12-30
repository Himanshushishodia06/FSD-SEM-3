const { access, appendFile, readFile, unlink, writeFile } = require('node:fs/promises');
const path = require('node:path');

const filePath = path.join(__dirname, 'sample.txt');
const initialContent = 'This is the initial content.\n';
const appendedContent = 'This content was appended.\n';

async function runCrudOperations() {
  try {
    await writeFile(filePath, initialContent, 'utf8');
    console.log('Create: sample.txt created.');

    const originalContent = await readFile(filePath, 'utf8');
    console.log(`Read: ${originalContent.trimEnd()}`);

    await appendFile(filePath, appendedContent, 'utf8');
    console.log('Update: appended new content.');

    const updatedContent = await readFile(filePath, 'utf8');
    console.log('Updated content:');
    console.log(updatedContent.trimEnd());

    await unlink(filePath);
    console.log('Delete: sample.txt deleted.');

    try {
      await access(filePath);
      throw new Error('Deletion verification failed: sample.txt still exists.');
    } catch (error) {
      if (error.code !== 'ENOENT') {
        throw error;
      }
      console.log('Verify: sample.txt no longer exists.');
    }
  } catch (error) {
    console.error('CRUD operation failed:', error);
    process.exitCode = 1;
  }
}

runCrudOperations();
