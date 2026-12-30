require('dotenv').config();

const { MongoClient } = require('mongodb');

const mongoUri = process.env.MONGO_URI || 'mongodb://127.0.0.1:27017';
const databaseName = 'studentDB';
const collectionName = 'students';
const initialStudents = [
  {
    _id: 'student-001',
    name: 'Aarav Sharma',
    age: 19,
    course: 'Computer Science',
    email: 'aarav@example.com',
  },
  {
    _id: 'student-002',
    name: 'Diya Patel',
    age: 22,
    course: 'Data Science',
    email: 'diya@example.com',
  },
  {
    _id: 'student-003',
    name: 'Kabir Singh',
    age: 20,
    course: 'Mathematics',
    email: 'kabir@example.com',
  },
  {
    _id: 'student-004',
    name: 'Meera Rao',
    age: 24,
    course: 'Cybersecurity',
    email: 'meera@example.com',
  },
  {
    _id: 'student-005',
    name: 'Rohan Gupta',
    age: 18,
    course: 'Graphic Design',
    email: 'rohan@example.com',
  },
];

async function runCrudOperations() {
  const client = new MongoClient(mongoUri, { serverSelectionTimeoutMS: 5000 });

  try {
    await client.connect();
    const collection = client.db(databaseName).collection(collectionName);
    console.log(`Connected to ${databaseName}.${collectionName}.`);

    await collection.deleteMany({});
    console.log('Cleared existing student records.');

    const insertResult = await collection.insertMany(initialStudents);
    console.log('\n1. INSERT:');
    console.log(`Inserted ${insertResult.insertedCount} student records.`);
    console.log(JSON.stringify(initialStudents, null, 2));

    const studentsOver20 = await collection
      .find({ age: { $gt: 20 } })
      .sort({ _id: 1 })
      .toArray();
    console.log('\n2. FIND students older than 20:');
    console.log(JSON.stringify(studentsOver20, null, 2));

    const updateResult = await collection.updateOne(
      { _id: 'student-001' },
      { $set: { age: 21 } },
    );
    const updatedStudent = await collection.findOne({ _id: 'student-001' });
    console.log('\n3. UPDATE student-001 age using $set:');
    console.log(
      JSON.stringify(
        {
          matchedCount: updateResult.matchedCount,
          modifiedCount: updateResult.modifiedCount,
          student: updatedStudent,
        },
        null,
        2,
      ),
    );

    const deleteResult = await collection.deleteOne({ _id: 'student-005' });
    console.log('\n4. DELETE student-005:');
    console.log(`Deleted ${deleteResult.deletedCount} student record.`);

    const remainingStudents = await collection.find({}).sort({ _id: 1 }).toArray();
    console.log('\nFinal documents in studentDB.students:');
    console.log(JSON.stringify(remainingStudents, null, 2));
  } catch (error) {
    console.error('MongoDB CRUD operation failed:', error.message);
    process.exitCode = 1;
  } finally {
    await client.close();
    console.log('MongoDB connection closed.');
  }
}

runCrudOperations().catch((error) => {
  console.error('Failed to close MongoDB connection:', error.message);
  process.exitCode = 1;
});
