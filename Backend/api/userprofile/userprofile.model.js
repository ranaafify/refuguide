const db = require('../../db');

async function ensureUserProfileColumns() {
    try {
        await db.query(`ALTER TABLE \`userprofile\` ADD COLUMN \`nationality\` VARCHAR(100) NULL`);
        console.log('  - added nationality column to userprofile');
    } catch (e) {}
    try {
        await db.query(`ALTER TABLE \`userprofile\` ADD COLUMN \`status\` VARCHAR(50) NULL DEFAULT 'active'`);
        console.log('  - added status column to userprofile');
    } catch (e) {}
    try {
        await db.query(`ALTER TABLE \`userprofile\` ADD COLUMN \`specialty_language\` VARCHAR(100) NULL`);
        console.log('  - added specialty_language column to userprofile');
    } catch (e) {}
}

ensureUserProfileColumns();

module.exports = {};
