const db = require('../../db');

async function ensureNotificationTable() {
    try {
        await db.query(`
            CREATE TABLE IF NOT EXISTS \`notification\` (
                \`notification_id\` INT AUTO_INCREMENT PRIMARY KEY,
                \`user_id\`         INT NULL,
                \`message\`         TEXT NOT NULL,
                \`is_read\`         TINYINT(1) DEFAULT 0,
                \`created_at\`      DATETIME DEFAULT CURRENT_TIMESTAMP
            )
        `);
        console.log('  - notification table ready');
    } catch (e) {
        console.log('  - notification table setup:', e.message);
    }
}

ensureNotificationTable();

module.exports = {};
