const db = require('../../db');

async function ensureHospitalTable() {
    try {
        // No FK constraint — fully self-contained, no dependency on service table
        await db.query(`
            CREATE TABLE IF NOT EXISTS \`hospital\` (
                \`hospital_id\` INT AUTO_INCREMENT PRIMARY KEY,
                \`service_id\`  INT NULL,
                \`name\`        VARCHAR(255) NOT NULL,
                \`specialty\`   VARCHAR(255),
                \`discount\`    VARCHAR(50),
                \`icon\`        VARCHAR(50),
                \`description\` TEXT,
                \`sort_order\`  INT DEFAULT 0,
                \`is_active\`   TINYINT(1) DEFAULT 1,
                \`created_at\`  DATETIME DEFAULT CURRENT_TIMESTAMP,
                \`updated_at\`  DATETIME DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP
            )
        `);

        // Add UNIQUE constraint if it doesn't already exist
        try {
            await db.query('ALTER TABLE `hospital` ADD UNIQUE KEY `uniq_name` (`name`)');
        } catch (_) { /* already exists */ }

        const hospitals = [
            { name: 'Cairo University Hospital',  specialty: 'General & Emergency',        discount: '50% off', icon: '🏥', description: "Egypt's largest public hospital offering comprehensive emergency and general medical services with dedicated refugee support desks.", sort_order: 1 },
            { name: 'Ain Shams Medical Center',   specialty: 'Pediatrics & Maternity',     discount: '40% off', icon: '👶', description: 'Specialized center for children and mothers, providing prenatal care, neonatal services, and pediatric consultations.', sort_order: 2 },
            { name: 'Dar Al Shifa Hospital',      specialty: 'Surgical & Orthopedic',      discount: '35% off', icon: '🔬', description: 'Advanced surgical and orthopedic facility equipped with modern operating theaters and post-operative rehabilitation.', sort_order: 3 },
            { name: 'Al Helal Hospital',          specialty: 'Mental Health & Psychiatry',  discount: '60% off', icon: '🧠', description: 'Dedicated mental health center offering therapy, counselling, and psychiatric support tailored to trauma-affected refugees.', sort_order: 4 },
            { name: 'Nasser Medical Institute',   specialty: 'Oncology & Chronic Disease',  discount: '45% off', icon: '💊', description: 'Specialist institute for cancer treatment and long-term chronic disease management with subsidised medication programs.', sort_order: 5 },
            { name: 'Alexandria Medical City',    specialty: 'Dental & Ophthalmology',     discount: '30% off', icon: '👁️', description: 'Multi-specialty facility covering dental care, eye exams, corrective lenses, and minor ophthalmic surgeries.', sort_order: 6 },
        ];

        for (const h of hospitals) {
            await db.query(
                'INSERT IGNORE INTO `hospital` (`name`, `specialty`, `discount`, `icon`, `description`, `sort_order`) VALUES (?, ?, ?, ?, ?, ?)',
                [h.name, h.specialty, h.discount, h.icon, h.description, h.sort_order]
            );
        }

        const [[{ count }]] = await db.query('SELECT COUNT(*) AS count FROM `hospital`');
        console.log(`  - hospital table ready (${count} rows)`);
    } catch (e) {
        console.error('  - hospital table setup ERROR:', e.message);
    }
}

module.exports = { ensureHospitalTable };
