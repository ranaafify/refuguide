const db = require('../../db');

async function ensureTranslatorRequestTable() {
    try {
        await db.query(`
            CREATE TABLE IF NOT EXISTS \`translator_request\` (
                \`request_id\`           INT AUTO_INCREMENT PRIMARY KEY,
                \`user_id\`              INT NULL,
                \`employee_user_id\`     INT NULL,
                \`full_name\`            VARCHAR(255) NOT NULL,
                \`phone_number\`         VARCHAR(50) NULL,
                \`language_needed\`      VARCHAR(100) NOT NULL,
                \`appointment_date\`     DATE NOT NULL,
                \`appointment_location\` VARCHAR(255) NOT NULL,
                \`notes\`                TEXT NULL,
                \`status\`               VARCHAR(50) DEFAULT 'Pending',
                \`created_at\`           DATETIME DEFAULT CURRENT_TIMESTAMP
            )
        `);
        console.log('  - translator_request table ready');
    } catch (e) {
        console.log('  - translator_request table setup:', e.message);
    }
    try {
        await db.query(`ALTER TABLE \`translator_request\` ADD COLUMN \`employee_user_id\` INT NULL`);
    } catch (e) {}
    try {
        await db.query(`ALTER TABLE \`translator_request\` ADD COLUMN \`payment_method\` ENUM('cash','card') NULL`);
    } catch (e) {}
    try {
        await db.query(`ALTER TABLE \`translator_request\` ADD COLUMN \`card_type\` VARCHAR(20) NULL`);
    } catch (e) {}
    try {
        await db.query(`ALTER TABLE \`translator_request\` ADD COLUMN \`amount\` INT DEFAULT 500`);
    } catch (e) {}
}

ensureTranslatorRequestTable();

module.exports = {};
