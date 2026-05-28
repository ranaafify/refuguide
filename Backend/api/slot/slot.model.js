const db = require('../../db');

async function ensureSlotTable() {
    try {
        await db.query(`
            CREATE TABLE IF NOT EXISTS \`appointment_slot\` (
                \`slot_id\`    INT AUTO_INCREMENT PRIMARY KEY,
                \`slot_date\`  DATE NOT NULL,
                \`slot_time\`  VARCHAR(20) NOT NULL,
                \`location\`   VARCHAR(255),
                \`booking_id\` INT NULL,
                \`is_active\`  TINYINT(1) DEFAULT 1,
                \`created_at\` DATETIME DEFAULT CURRENT_TIMESTAMP,
                UNIQUE KEY \`uniq_date_time\` (\`slot_date\`, \`slot_time\`)
            )
        `);
        console.log('  - appointment_slot table ready');
    } catch (e) {
        console.log('  - appointment_slot table setup:', e.message);
    }
}

module.exports = { ensureSlotTable };
