require('dotenv').config();

const { MongoClient } = require('mongodb');

const mongoUri = process.env.MONGO_URI || 'mongodb://127.0.0.1:27017';
const databaseName = 'studentDB';
const collectionName = 'students';

async function setupStudentDatabase() {
  const client = new MongoClient(mongoUri, { serverSelectionTimeoutMS: 5000 });

  try {
    await client.connect();
    console.log('Connected to MongoDB.');

    const database = client.db(databaseName);
    console.log(`Selected database "${databaseName}".`);

    const collectionExists = await database
      .listCollections({ name: collectionName }, { nameOnly: true })
      .hasNext();
    if (collectionExists) {
      console.log(`Collection "${collectionName}" already exists.`);
    } else {
      try {
        await database.createCollection(collectionName);
        console.log(`Created collection "${collectionName}".`);
      } catch (error) {
        if (error.code !== 48 && error.codeName !== 'NamespaceExists') {
          throw error;
        }
        console.log(`Collection "${collectionName}" already exists.`);
      }
    }

    const collections = await database.listCollections().toArray();
    const collectionNames = collections.map(({ name }) => name).sort();
    console.log(`Collections in "${databaseName}":`);
    console.log(JSON.stringify(collectionNames, null, 2));

    if (!collectionNames.includes(collectionName)) {
      throw new Error(`Collection "${collectionName}" was not found after creation.`);
    }
    console.log(`Verified database "${databaseName}" and collection "${collectionName}".`);
  } catch (error) {
    console.error('MongoDB setup failed:', error.message);
    process.exitCode = 1;
  } finally {
    await client.close();
    console.log('MongoDB connection closed.');
  }
}

setupStudentDatabase().catch((error) => {
  console.error('Failed to close MongoDB connection:', error.message);
  process.exitCode = 1;
});
