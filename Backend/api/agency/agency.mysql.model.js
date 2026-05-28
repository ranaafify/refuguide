const db = require('../../db');

async function ensureAgencyTable() {
    try {
        await db.query(`
            CREATE TABLE IF NOT EXISTS \`agency\` (
                \`agency_id\`    INT AUTO_INCREMENT PRIMARY KEY,
                \`agency_name\`  VARCHAR(100) NOT NULL UNIQUE,
                \`agency_type\`  VARCHAR(100),
                \`agency_address\` VARCHAR(255),
                \`agency_email\`   VARCHAR(255),
                \`agency_ph_num\`  VARCHAR(50),
                \`subtitle\`       VARCHAR(255),
                \`phones_json\`    TEXT,
                \`emails_json\`    TEXT,
                \`hours_json\`     TEXT,
                \`sort_order\`     INT DEFAULT 0,
                \`is_active\`      TINYINT(1) DEFAULT 1,
                \`created_at\`     DATETIME DEFAULT CURRENT_TIMESTAMP,
                \`updated_at\`     DATETIME DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP
            )
        `);

        // Add columns if table already existed without them
        const alterCols = [
            "ALTER TABLE `agency` ADD COLUMN `subtitle`    VARCHAR(255) NULL",
            "ALTER TABLE `agency` ADD COLUMN `phones_json` TEXT NULL",
            "ALTER TABLE `agency` ADD COLUMN `emails_json` TEXT NULL",
            "ALTER TABLE `agency` ADD COLUMN `hours_json`  TEXT NULL",
            "ALTER TABLE `agency` ADD COLUMN `sort_order`  INT DEFAULT 0",
            "ALTER TABLE `agency` ADD COLUMN `is_active`   TINYINT(1) DEFAULT 1",
        ];
        for (const sql of alterCols) {
            try { await db.query(sql); } catch (_) { /* column already exists */ }
        }

        const agencies = [
            {
                agency_name:    'UNHCR 6th of October Office',
                agency_type:    'UN Agency',
                agency_address: '17 Mecca El-Mokarrama, First 6th of October, Giza Governorate 3231441, Egypt',
                agency_email:   null,
                agency_ph_num:  '02 27390400',
                subtitle:       'UNHCR Sub-Office — 6th of October City, Giza',
                phones_json: JSON.stringify([
                    { label: '', number: '02 27390400' },
                ]),
                emails_json: null,
                hours_json: JSON.stringify([
                    { day: 'Sunday',    hours: '8:00 AM – 3:30 PM' },
                    { day: 'Monday',    hours: '8:00 AM – 3:30 PM' },
                    { day: 'Tuesday',   hours: '8:00 AM – 3:30 PM' },
                    { day: 'Wednesday', hours: '8:00 AM – 3:30 PM' },
                    { day: 'Thursday',  hours: '8:00 AM – 3:30 PM' },
                    { day: 'Friday',    hours: 'Closed' },
                    { day: 'Saturday',  hours: 'Closed' },
                ]),
                sort_order: 1,
            },
        ];

        for (const a of agencies) {
            await db.query(
                `INSERT IGNORE INTO \`agency\`
                    (\`agency_name\`, \`agency_type\`, \`agency_address\`, \`agency_email\`, \`agency_ph_num\`,
                     \`subtitle\`, \`phones_json\`, \`emails_json\`, \`hours_json\`, \`sort_order\`)
                 VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?)`,
                [a.agency_name, a.agency_type, a.agency_address, a.agency_email, a.agency_ph_num,
                 a.subtitle, a.phones_json, a.emails_json, a.hours_json, a.sort_order]
            );
        }

        console.log('  - agency table ready');
    } catch (e) {
        console.log('  - agency table setup:', e.message);
    }
}

module.exports = { ensureAgencyTable };
