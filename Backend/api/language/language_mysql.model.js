const db = require('../../db');

const LANGUAGES = [
    'Arabic', 'English', 'French', 'Amharic', 'Tigrinya',
    'Somali', 'Swahili', 'Hausa', 'Oromo', 'Sudanese Arabic',
    'Darija (Moroccan Arabic)', 'Turkish', 'Farsi', 'Urdu', 'Other'
];

async function ensureLanguageTable() {
    try {
        await db.query(`
            CREATE TABLE IF NOT EXISTS \`language_list\` (
                \`language_id\` INT AUTO_INCREMENT PRIMARY KEY,
                \`language_name\` VARCHAR(100) NOT NULL UNIQUE
            )
        `);
        // Seed languages if table is empty
        const [rows] = await db.query('SELECT COUNT(*) AS cnt FROM `language_list`');
        if (rows[0].cnt === 0) {
            for (const name of LANGUAGES) {
                await db.query('INSERT INTO `language_list` (`language_name`) VALUES (?)', [name]);
            }
            console.log('  - language_list table seeded');
        } else {
            console.log('  - language_list table ready');
        }
    } catch (e) {
        console.log('  - language_list table setup:', e.message);
    }

    // Add language_list_id column to userprofile for linking
    try {
        await db.query(`ALTER TABLE \`userprofile\` ADD COLUMN \`language_list_id\` INT NULL`);
        console.log('  - added language_list_id column to userprofile');
    } catch (e) {}
}

ensureLanguageTable();

module.exports = {};
