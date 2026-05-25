const mysql = require('mysql2/promise');

async function testConnection() {
    try {
        const connection = await mysql.createConnection({
            host: 'localhost',
            user: 'root',
            password: '',
            database: 'grad_refuguide'
        });

        console.log('✅ Connected to MySQL database "grad_refuguide"!');

        const [tables] = await connection.query('SHOW TABLES');
        const tableNames = tables.map(t => Object.values(t)[0]);
        console.log('Tables in database:', tableNames);

        for (let name of ['user', 'userprofile', 'donor', 'support']) {
            if (tableNames.includes(name)) {
                const [columns] = await connection.query(`DESCRIBE \`${name}\``);
                console.log(`\nColumns in table "${name}":`);
                console.log(columns);
            } else {
                console.log(`\nTable "${name}" does not exist.`);
            }
        }

        await connection.end();
    } catch (error) {
        console.error('❌ Error connecting to MySQL:', error.message);
    }
}

testConnection();
