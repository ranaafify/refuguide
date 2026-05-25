const mysql = require('mysql2/promise');
require('dotenv').config();

const pool = mysql.createPool({
    host: process.env.DB_HOST || 'localhost',
    user: process.env.DB_USER || 'root',
    password: process.env.DB_PASSWORD || '',
    database: process.env.DB_NAME || 'grad_refuguide',
    waitForConnections: true,
    connectionLimit: 10,
    queueLimit: 0
});

async function runAlterations() {
    try {
        const connection = await pool.getConnection();
        console.log('✅ Connected to MySQL database via Pool!');

        // Alterations to make donor table robust for frontend data
        try {
            await connection.query('ALTER TABLE `donor` MODIFY `user_id` INT(11) NULL;');
            console.log('  - Altered donor.user_id to allow NULL');
        } catch (e) {
            console.log('  - Could not alter donor.user_id:', e.message);
        }

        try {
            await connection.query('ALTER TABLE `donor` MODIFY `card_number` VARCHAR(50) NOT NULL;');
            console.log('  - Altered donor.card_number to VARCHAR(50)');
        } catch (e) {
            console.log('  - Could not alter donor.card_number:', e.message);
        }

        try {
            await connection.query('ALTER TABLE `donor` MODIFY `exp_date` VARCHAR(50) NOT NULL;');
            console.log('  - Altered donor.exp_date to VARCHAR(50)');
        } catch (e) {
            console.log('  - Could not alter donor.exp_date:', e.message);
        }

        try {
            await connection.query('ALTER TABLE `donor` MODIFY `CVV` VARCHAR(10) NOT NULL;');
            console.log('  - Altered donor.CVV to VARCHAR(10)');
        } catch (e) {
            console.log('  - Could not alter donor.CVV:', e.message);
        }

        // Alterations to make support table robust for guests
        try {
            await connection.query('ALTER TABLE `support` MODIFY `user_id` INT(11) NULL;');
            console.log('  - Altered support.user_id to allow NULL');
        } catch (e) {
            console.log('  - Could not alter support.user_id:', e.message);
        }

        // Alterations to make userprofile optional fields nullable and ProfilePicture large enough for base64
        try {
            await connection.query('ALTER TABLE `userprofile` MODIFY `ProfilePicture` LONGTEXT NULL;');
            console.log('  - Altered userprofile.ProfilePicture to LONGTEXT');
        } catch (e) {
            console.log('  - Could not alter userprofile.ProfilePicture to LONGTEXT:', e.message);
        }
        try {
            await connection.query('ALTER TABLE `userprofile` MODIFY `Phone Number` VARCHAR(30) NULL;');
            console.log('  - Altered userprofile.Phone Number to allow NULL');
        } catch (e) {
            console.log('  - Could not alter userprofile.Phone Number:', e.message);
        }
        try {
            await connection.query('ALTER TABLE `userprofile` MODIFY `user_Location` VARCHAR(255) NULL;');
            console.log('  - Altered userprofile.user_Location to allow NULL');
        } catch (e) {
            console.log('  - Could not alter userprofile.user_Location:', e.message);
        }
        try {
            await connection.query('ALTER TABLE `userprofile` MODIFY `last_name` VARCHAR(255) NULL;');
            console.log('  - Altered userprofile.last_name to allow NULL');
        } catch (e) {
            console.log('  - Could not alter userprofile.last_name:', e.message);
        }
        try {
            await connection.query('ALTER TABLE `userprofile` MODIFY `language_id` INT(11) NULL;');
            console.log('  - Altered userprofile.language_id to allow NULL');
        } catch (e) {
            console.log('  - Could not alter userprofile.language_id:', e.message);
        }

        // Make document file_path large enough to store base64 files
        try {
            await connection.query('ALTER TABLE `document` MODIFY `file_path` LONGTEXT NULL;');
            console.log('  - Altered document.file_path to LONGTEXT');
        } catch (e) {
            console.log('  - Could not alter document.file_path:', e.message);
        }

        // Add amount and cause columns to donor table
        try {
            await connection.query('ALTER TABLE `donor` ADD COLUMN `amount` VARCHAR(50) NULL;');
            console.log('  - Added donor.amount column');
        } catch (e) {
            console.log('  - Could not add donor.amount:', e.message);
        }
        try {
            await connection.query('ALTER TABLE `donor` ADD COLUMN `cause` VARCHAR(255) NULL;');
            console.log('  - Added donor.cause column');
        } catch (e) {
            console.log('  - Could not add donor.cause:', e.message);
        }

        // Allow booking.resource_center_id to be NULL
        try {
            await connection.query('ALTER TABLE `booking` MODIFY `resource_center_id` INT(11) NULL;');
            console.log('  - Altered booking.resource_center_id to allow NULL');
        } catch (e) {
            console.log('  - Could not alter booking.resource_center_id:', e.message);
        }

        // Allow story.user_id to be NULL for anonymous submissions
        try {
            await connection.query('ALTER TABLE `story` MODIFY `user_id` INT(11) NULL;');
            console.log('  - Altered story.user_id to allow NULL');
        } catch (e) {
            console.log('  - Could not alter story.user_id:', e.message);
        }

        connection.release();
        console.log('✅ MySQL schema alterations executed!');
    } catch (err) {
        console.error('❌ Error during MySQL setup:', err.message);
    }
}

// Run alterations on startup
runAlterations();

module.exports = pool;
