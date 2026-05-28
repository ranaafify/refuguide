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
        // Add missing columns if table existed with old schema
        const migrations = [
            "ALTER TABLE `notification` ADD COLUMN `message` TEXT NULL",
            "ALTER TABLE `notification` ADD COLUMN `is_read` TINYINT(1) DEFAULT 0",
            "ALTER TABLE `notification` ADD COLUMN `user_id` INT NULL",
            "ALTER TABLE `notification` ADD COLUMN `created_at` DATETIME DEFAULT CURRENT_TIMESTAMP",
        ];
        for (const sql of migrations) {
            try { await db.query(sql); } catch (_) {}
        }
        console.log('  - notification table ready');
    } catch (e) {
        console.log('  - notification table setup:', e.message);
    }
}

ensureNotificationTable();

module.exports = {};
