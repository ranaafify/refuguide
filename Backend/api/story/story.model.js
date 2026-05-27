const db = require('../../db');

async function ensureStoryTable() {
    try {
        await db.query(`
            CREATE TABLE IF NOT EXISTS \`story\` (
                \`story_id\`   INT AUTO_INCREMENT PRIMARY KEY,
                \`user_name\`  VARCHAR(255) NOT NULL,
                \`user_story\` TEXT NOT NULL,
                \`nationality\` VARCHAR(100) NOT NULL,
                \`user_id\`    INT NULL,
                \`created_at\` DATETIME DEFAULT CURRENT_TIMESTAMP
            )
        `);
        console.log('  - story table ready');
    } catch (e) {
        console.log('  - story table setup:', e.message);
    }
}

ensureStoryTable();

module.exports = {};
