const db = require('../../db');

async function ensurePaymentTable() {
    try {
        await db.query(`
            CREATE TABLE IF NOT EXISTS \`payment\` (
                \`payment_id\`      INT AUTO_INCREMENT PRIMARY KEY,
                \`booking_id\`      INT NULL,
                \`user_id\`         INT NULL,
                \`payment_method\`  VARCHAR(50) NOT NULL,
                \`card_type\`       VARCHAR(50) NULL,
                \`cardholder_name\` VARCHAR(255) NULL,
                \`card_number\`     VARCHAR(20) NULL,
                \`expiry_date\`     VARCHAR(20) NULL,
                \`amount\`          VARCHAR(50) NOT NULL,
                \`payment_date\`    DATETIME DEFAULT CURRENT_TIMESTAMP,
                \`payment_status\`  VARCHAR(50) DEFAULT 'Pending',
                \`created_at\`      DATETIME DEFAULT CURRENT_TIMESTAMP,
                \`updated_at\`      DATETIME DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP
            )
        `);
        console.log('  - payment table ready');
    } catch (e) {
        console.log('  - payment table setup:', e.message);
    }
}

ensurePaymentTable();

module.exports = {};
