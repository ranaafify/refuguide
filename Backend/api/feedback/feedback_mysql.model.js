const db = require('../../db');

async function initFeedbackTable() {
    await db.query(`
        CREATE TABLE IF NOT EXISTS \`feedback\` (
            \`feedback_id\` INT AUTO_INCREMENT PRIMARY KEY,
            \`user_id\`     INT,
            \`rating\`      TINYINT NOT NULL,
            \`comments\`    TEXT NOT NULL,
            \`created_at\`  DATETIME DEFAULT CURRENT_TIMESTAMP
        )
    `);
    // Add created_at column if it doesn't exist
    await db.query(`
        ALTER TABLE \`feedback\` ADD COLUMN \`created_at\` DATETIME DEFAULT CURRENT_TIMESTAMP
    `).catch(() => {});
    // Ensure the default is set on existing tables
    await db.query(`
        ALTER TABLE \`feedback\` MODIFY COLUMN \`created_at\` DATETIME DEFAULT CURRENT_TIMESTAMP
    `).catch(() => {});
    // Backfill NULL dates on existing records
    await db.query(`
        UPDATE \`feedback\` SET \`created_at\` = NOW() WHERE \`created_at\` IS NULL
    `).catch(() => {});
}

initFeedbackTable().catch(e => console.error('feedback table init error:', e.message));

module.exports = {};
