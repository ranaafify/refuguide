const db = require('../../db');

async function ensureServiceTable() {
    try {
        await db.query(`
            CREATE TABLE IF NOT EXISTS \`service\` (
                \`service_id\`  INT AUTO_INCREMENT PRIMARY KEY,
                \`service_key\` VARCHAR(50) UNIQUE NOT NULL,
                \`title\`       VARCHAR(255) NOT NULL,
                \`description\` TEXT,
                \`icon\`        VARCHAR(50),
                \`color\`       VARCHAR(20),
                \`sort_order\`  INT DEFAULT 0,
                \`is_active\`   TINYINT(1) DEFAULT 1,
                \`created_at\`  DATETIME DEFAULT CURRENT_TIMESTAMP,
                \`updated_at\`  DATETIME DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP
            )
        `);

        await db.query(`
            INSERT IGNORE INTO \`service\` (\`service_key\`, \`title\`, \`description\`, \`icon\`, \`color\`, \`sort_order\`) VALUES
            ('requireddocs', 'Required Documents & Permits',      'Learn which documents you need as a refugee in Egypt — UNHCR cards, residency permits, and more.', '📋', '#1B2F4E', 1),
            ('docs',         'Document Processing',               'Complete official paperwork online from the comfort of your home.',                               '📄', '#1a5276', 2),
            ('unhcr',        'UNHCR Appointments',                'Schedule and manage your official UNHCR registration appointments.',                              '🏛️', '#117a65', 3),
            ('translator',   'Translator Services',               'Connect with certified translators for documents and appointments.',                              '🌐', '#154360', 4),
            ('arabic',       'Arabic Language Courses',           'Certified Arabic and language programmes in Cairo for refugees and newcomers.',                   '📚', '#7d6608', 5),
            ('healthcare',   'Healthcare & Hospital Referrals',   'Access our network of partner hospitals offering refugee-friendly services.',                     '🏥', '#922b21', 6),
            ('education',    'Education — Universities & Schools','Access universities, schools, and education programs available to refugees in Egypt.',             '🎓', '#1e40af', 7)
        `);

        console.log('  - service table ready');
    } catch (e) {
        console.log('  - service table setup:', e.message);
    }
}

module.exports = { ensureServiceTable };
