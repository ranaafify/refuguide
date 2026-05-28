const db = require('../../db');

async function ensureRequiredDocumentTable() {
    try {
        await db.query(`
            CREATE TABLE IF NOT EXISTS \`required_document\` (
                \`doc_id\`      INT AUTO_INCREMENT PRIMARY KEY,
                \`service_id\`  INT NULL,
                \`category\`    VARCHAR(100) NOT NULL,
                \`title\`       VARCHAR(255) NOT NULL UNIQUE,
                \`subtitle\`    VARCHAR(255),
                \`badge\`       VARCHAR(50),
                \`badge_color\` VARCHAR(20),
                \`badge_bg\`    VARCHAR(20),
                \`icon\`        VARCHAR(50),
                \`icon_bg\`     VARCHAR(20),
                \`description\` TEXT,
                \`sort_order\`  INT DEFAULT 0,
                \`is_active\`   TINYINT(1) DEFAULT 1,
                \`created_at\`  DATETIME DEFAULT CURRENT_TIMESTAMP,
                \`updated_at\`  DATETIME DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
                FOREIGN KEY (\`service_id\`) REFERENCES \`service\`(\`service_id\`) ON DELETE SET NULL
            )
        `);

        const [[svcRow]] = await db.query("SELECT service_id FROM `service` WHERE service_key = 'requireddocs'");
        const sid = svcRow?.service_id || null;

        const docs = [
            {
                category: 'UNHCR Cards', title: 'White Certificate', subtitle: 'Initial Registration',
                badge: '~6 mo', badge_color: '#64748b', badge_bg: '#f1f5f9',
                icon: '📋', icon_bg: '#eaf0f6', sort_order: 1,
                description: "Issued when you register with UNHCR but don't yet have complete identity documents. Valid ~6 months.",
            },
            {
                category: 'UNHCR Cards', title: 'Yellow Card', subtitle: 'Asylum Seeker',
                badge: '~18 mo', badge_color: '#92400e', badge_bg: '#fef3c7',
                icon: '🌍', icon_bg: '#fef9ec', sort_order: 2,
                description: 'For asylum seekers under review. Requires passport or official ID with photo and nationality. Valid ~18 months.',
            },
            {
                category: 'UNHCR Cards', title: 'Blue Card', subtitle: 'Recognized Refugee',
                badge: '~3 yrs', badge_color: '#64748b', badge_bg: '#f1f5f9',
                icon: '🔵', icon_bg: '#eff6ff', sort_order: 3,
                description: 'Issued after UNHCR officially recognizes your refugee status following review and approval. Valid ~3 years.',
            },
            {
                category: 'Residency & Licenses', title: 'Residency Permit', subtitle: 'Egyptian Immigration Authority',
                badge: 'Required', badge_color: '#065f46', badge_bg: '#d1fae5',
                icon: '🏠', icon_bg: '#f0fdf4', sort_order: 4,
                description: 'Requires passport, UNHCR card (any type), personal photos, and attendance at the immigration office.',
            },
            {
                category: 'Residency & Licenses', title: "Driver's License", subtitle: 'Requires valid residency',
                badge: '18+ yrs', badge_color: '#92400e', badge_bg: '#fef3c7',
                icon: '🚗', icon_bg: '#fff7ed', sort_order: 5,
                description: 'Available to refugees with a valid residency permit. Requires medical exam, driving test, and being 18 or older.',
            },
        ];

        for (const d of docs) {
            await db.query(
                'INSERT IGNORE INTO `required_document` (`service_id`, `category`, `title`, `subtitle`, `badge`, `badge_color`, `badge_bg`, `icon`, `icon_bg`, `description`, `sort_order`) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)',
                [sid, d.category, d.title, d.subtitle, d.badge, d.badge_color, d.badge_bg, d.icon, d.icon_bg, d.description, d.sort_order]
            );
        }

        console.log('  - required_document table ready');
    } catch (e) {
        console.log('  - required_document table setup:', e.message);
    }
}

module.exports = { ensureRequiredDocumentTable };
