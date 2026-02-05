// To run this script:
// 1. Ensure you have Node.js and MySQL running.
// 2. Install the necessary library: npm install mysql2
// 3. Run the script: node database_operations.js

const mysql = require('mysql2/promise');

// IMPORTANT: Replace these placeholder values with your actual MySQL credentials
// The 'Access denied' error means the user or password below is INCORRECT.
const dbConfig = {
    host: 'localhost',
    user: 'root',      // Your MySQL username
    // <<<--- CRITICAL CHANGE HERE: Use the correct password for your 'root' user.
    // If you are using XAMPP/WAMP, try leaving it as an empty string: ''
    password: 'YES', // Your MySQL password (CHANGE THIS)
    database: 'college_db' // The database name you want to use
};

/**
 * Creates the database and table if they do not already exist.
 * @param {mysql.Connection} connection - The established database connection object.
 */
async function setupDatabase(connection) {
    // 1. Ensure the database exists
    await connection.query(`CREATE DATABASE IF NOT EXISTS ${dbConfig.database}`);
    await connection.changeUser({ database: dbConfig.database });

    console.log(`\n--- Database setup complete. Using database: ${dbConfig.database} ---`);

    // 2. Create the students table
    const createTableQuery = `
        CREATE TABLE IF NOT EXISTS students (
            rollno INT PRIMARY KEY,
            name VARCHAR(100) NOT NULL,
            address VARCHAR(255)
        );
    `;
    await connection.execute(createTableQuery);
    console.log("Table 'students' ensured to exist.");
}

/**
 * Performs all required CRUD operations (Insert, Update, Delete, Read).
 */
async function runDatabaseOperations() {
    let connection;
    try {
        // Establish Connection (without selecting a database initially)
        connection = await mysql.createConnection({
            host: dbConfig.host,
            user: dbConfig.user,
            password: dbConfig.password
        });

        await setupDatabase(connection);

        // --- 1. INSERT: Insert 10 initial records ---
        console.log("\n--- 1. INSERT: Inserting 10 records ---");
        const studentsToInsert = [
            [101, 'Alice Johnson', '123 Oak St'],
            [102, 'Bob Smith', '456 Pine Ave'],
            [103, 'Charlie Brown', '789 Elm Rd'],
            [104, 'Diana Prince', '101 Cedar Ln'],
            [105, 'Ethan Hunt', '202 Maple Dr'],
            [106, 'Fiona Glenanne', '303 Birch Ct'],
            [107, 'George Lucas', '404 Aspen Way'],
            [108, 'Hannah Baker', '505 Willow Pkwy'],
            [109, 'Ivy Reed', '606 Poplar Blvd'],
            [110, 'Jack Sparrow', '707 Palm Beach']
        ];

        const insertQuery = "INSERT INTO students (rollno, name, address) VALUES ?";
        const [insertResult] = await connection.query(insertQuery, [studentsToInsert]);
        console.log(`Inserted ${insertResult.affectedRows} records.`);

        // --- 2. READ: Select all records before modification ---
        console.log("\n--- 2. READ: All records before modification ---");
        let [rows] = await connection.execute("SELECT * FROM students");
        console.table(rows);

        // --- 3. UPDATE: Update a particular student's record (Rollno 104) ---
        console.log("\n--- 3. UPDATE: Updating record for Rollno 104 ---");
        const newAddress = '999 New Downtown Address';
        const updateQuery = "UPDATE students SET address = ? WHERE rollno = ?";
        const [updateResult] = await connection.execute(updateQuery, [newAddress, 104]);
        console.log(`Rows affected by update: ${updateResult.affectedRows}.`);

        // --- 4. DELETE: Delete a record (Rollno 102) ---
        console.log("\n--- 4. DELETE: Deleting record for Rollno 102 ---");
        const deleteRollno = 102;
        const deleteQuery = "DELETE FROM students WHERE rollno = ?";
        const [deleteResult] = await connection.execute(deleteQuery, [deleteRollno]);
        console.log(`Rows affected by deletion: ${deleteResult.affectedRows}.`);

        // --- 5. READ: Select all remaining records after modification ---
        console.log("\n--- 5. READ: All records remaining after Update and Delete ---");
        [rows] = await connection.execute("SELECT * FROM students ORDER BY rollno");
        console.table(rows);

    } catch (err) {
        console.error("Database Operation Failed:", err.message);
        console.error("Please check your database configuration (host, user, password) and ensure your MySQL server is running.");
    } finally {
        if (connection) {
            await connection.end();
            console.log("\n--- Connection closed. ---");
        }
    }
}

// Start the operations
runDatabaseOperations();