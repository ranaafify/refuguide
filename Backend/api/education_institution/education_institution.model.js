const db = require('../../db');

async function ensureEducationTable() {
    try {
        await db.query(`
            CREATE TABLE IF NOT EXISTS \`education_institution\` (
                \`institution_id\` INT AUTO_INCREMENT PRIMARY KEY,
                \`service_id\`     INT NULL,
                \`type\`           ENUM('university','school') NOT NULL,
                \`name\`           VARCHAR(255) NOT NULL UNIQUE,
                \`tag\`            VARCHAR(100),
                \`tag_color\`      VARCHAR(20),
                \`icon\`           VARCHAR(50),
                \`description\`    TEXT,
                \`location\`       VARCHAR(255),
                \`phone\`          VARCHAR(100),
                \`website\`        VARCHAR(255),
                \`hours\`          VARCHAR(255),
                \`fees\`           VARCHAR(100),
                \`sort_order\`     INT DEFAULT 0,
                \`is_active\`      TINYINT(1) DEFAULT 1,
                \`created_at\`     DATETIME DEFAULT CURRENT_TIMESTAMP,
                \`updated_at\`     DATETIME DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
                FOREIGN KEY (\`service_id\`) REFERENCES \`service\`(\`service_id\`) ON DELETE SET NULL
            )
        `);

        const [[svcRow]] = await db.query("SELECT service_id FROM `service` WHERE service_key = 'education'");
        const sid = svcRow?.service_id || null;

        const universities = [
            {
                name: 'Cairo University',
                tag: 'Public', tag_color: '#1a5276', icon: '🎓',
                description: "Egypt's largest and most prestigious public university. Accepts UNHCR-registered refugees with subsidized or waived tuition fees. Offers undergraduate and postgraduate programs across faculties of law, medicine, engineering, arts, and sciences.",
                location: 'Giza, Cairo', fees: 'Subsidized', sort_order: 1,
            },
            {
                name: 'Ain Shams University',
                tag: 'Public', tag_color: '#1a5276', icon: '🎓',
                description: 'Major public university in Cairo with a dedicated international students office. Provides pathways for refugees to enroll in academic programs. Faculties include commerce, education, science, engineering, and medicine.',
                location: 'Abbassia, Cairo', fees: 'Subsidized', sort_order: 2,
            },
            {
                name: 'Alexandria University',
                tag: 'Public', tag_color: '#1a5276', icon: '🎓',
                description: 'Premier public university on the Mediterranean coast. Open to UNHCR-registered refugees across a broad range of disciplines. Known for its strong medicine, pharmacy, and engineering programs.',
                location: 'Alexandria', fees: 'Subsidized', sort_order: 3,
            },
            {
                name: 'American University in Cairo (AUC)',
                tag: 'Private / Scholarship', tag_color: '#7c3aed', icon: '🏛️',
                description: 'Leading private English-language university offering the Refugee Education Initiative, which provides partial and full scholarships for registered refugees. Strong programs in social sciences, business, and humanities.',
                location: 'New Cairo', fees: 'Scholarship available', sort_order: 4,
            },
            {
                name: 'German University in Cairo (GUC)',
                tag: 'Private', tag_color: '#d97706', icon: '🏛️',
                description: 'German-Egyptian private university offering European-style education in engineering, applied sciences, management, and pharmacy. Partners with DAAD for refugee student support programs.',
                location: 'New Cairo', fees: 'Partial scholarship', sort_order: 5,
            },
            {
                name: 'Helwan University',
                tag: 'Public', tag_color: '#1a5276', icon: '🎓',
                description: 'Affordable public university with a wide range of technical and applied programs including fine arts, engineering, music, and social work. Known for its inclusive enrollment policies toward refugee students.',
                location: 'Helwan, Cairo', fees: 'Low cost', sort_order: 6,
            },
            {
                name: 'Mansoura University',
                tag: 'Public', tag_color: '#1a5276', icon: '🎓',
                description: 'Well-established public university in the Nile Delta region. Offers medical, engineering, and science programs with lower living costs than Cairo. Accepts refugees with valid UNHCR documentation.',
                location: 'Mansoura, Dakahlia', fees: 'Subsidized', sort_order: 7,
            },
            {
                name: 'Arab Academy for Science & Technology',
                tag: 'Semi-Public', tag_color: '#0891b2', icon: '⚓',
                description: 'Specializes in maritime transport, technology, and management. Regionally recognized degrees and partnerships with Arab countries. Offers competitive programs in engineering, computing, and business.',
                location: 'Alexandria & Cairo', fees: 'Varies', sort_order: 8,
            },
        ];

        const schools = [
            {
                name: 'Egyptian Public Schools (Ministry of Education)',
                tag: 'Government — Free', tag_color: '#16a34a', icon: '🏫',
                description: "Refugee children aged 6–18 are entitled to enroll in Egyptian public schools free of charge under government policy. Instruction is in Arabic. UNHCR registration or a valid document is required for enrollment at most schools.",
                location: 'Nationwide', fees: 'Free', sort_order: 1,
            },
            {
                name: 'UNHCR Community Learning Centers',
                tag: 'UNHCR Partner — Free', tag_color: '#0891b2', icon: '📚',
                description: "UNHCR-supported non-formal education centers offering Arabic literacy, numeracy, and life-skills classes for out-of-school refugee children. Bridge programs help children re-integrate into formal schooling.",
                location: 'Cairo, Alexandria, Damietta', fees: 'Free', sort_order: 2,
            },
            {
                name: "St. Andrew's Refugee Services (StARS) — Children's Program",
                tag: 'UNHCR Partner — Free', tag_color: '#0891b2', icon: '⭐',
                description: "Offers tutoring, school support, and after-school programs for refugee children. Helps with school enrollment paperwork and provides school supplies. Targeted support for Sudanese, Syrian, and Eritrean children.",
                location: 'Zamalek, Cairo',
                phone: '01033348659',
                hours: 'Sunday – Thursday, 9:00 am – 4:00 pm',
                fees: 'Free', sort_order: 3,
            },
            {
                name: 'Caritas Egypt — Education Program',
                tag: 'NGO — Subsidized', tag_color: '#7c3aed', icon: '✝️',
                description: 'Provides subsidized schooling, tutoring support, and school-readiness classes for refugee and vulnerable migrant children. Works alongside its social integration program to support whole families.',
                location: 'Nasr City, Cairo',
                phone: '02 2796 1441',
                hours: 'Monday – Friday, 8:30 am – 3:30 pm',
                fees: 'Subsidized', sort_order: 4,
            },
            {
                name: 'Catholic Relief Services (CRS) — Education',
                tag: 'UNHCR Partner — Free', tag_color: '#0891b2', icon: '📖',
                description: 'CRS runs tutoring assistance programs and school-supply distribution for UNHCR-registered refugee children. Focuses on keeping children in school and supporting academic performance.',
                location: 'Maadi, Cairo',
                phone: '01285003114',
                hours: 'Sunday – Thursday, 9:00 am – 3:00 pm',
                fees: 'Free for registered refugees', sort_order: 5,
            },
            {
                name: 'Educate Me Foundation',
                tag: 'Egyptian NGO', tag_color: '#d97706', icon: '💡',
                description: 'Egyptian NGO that supports marginalized children including refugees through school enrollment, psychosocial support, and after-school tutoring. Partners with community centers across Greater Cairo.',
                location: 'Greater Cairo', fees: 'Free', sort_order: 6,
            },
            {
                name: 'International Community School (ICS)',
                tag: 'Private / International', tag_color: '#922b21', icon: '🌍',
                description: 'English-language international school offering the British curriculum from KG to Grade 12. Accepts refugee children and offers need-based fee reductions in some cases. Strong arts and STEM programs.',
                location: 'Maadi, Cairo', fees: 'Fee-based (reductions available)', sort_order: 7,
            },
            {
                name: 'Sawiris Foundation Education Support',
                tag: 'Foundation Grant', tag_color: '#475569', icon: '🤝',
                description: 'The Sawiris Foundation supports education initiatives for underprivileged students in Egypt, including refugees. Provides scholarships and school-supply grants through partner organizations.',
                location: 'Cairo', fees: 'Scholarship / Grant', sort_order: 8,
            },
        ];

        for (const u of universities) {
            await db.query(
                'INSERT IGNORE INTO `education_institution` (`service_id`, `type`, `name`, `tag`, `tag_color`, `icon`, `description`, `location`, `phone`, `website`, `hours`, `fees`, `sort_order`) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)',
                [sid, 'university', u.name, u.tag, u.tag_color, u.icon, u.description, u.location || null, u.phone || null, u.website || null, u.hours || null, u.fees || null, u.sort_order]
            );
        }
        for (const s of schools) {
            await db.query(
                'INSERT IGNORE INTO `education_institution` (`service_id`, `type`, `name`, `tag`, `tag_color`, `icon`, `description`, `location`, `phone`, `website`, `hours`, `fees`, `sort_order`) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)',
                [sid, 'school', s.name, s.tag, s.tag_color, s.icon, s.description, s.location || null, s.phone || null, s.website || null, s.hours || null, s.fees || null, s.sort_order]
            );
        }

        console.log('  - education_institution table ready');
    } catch (e) {
        console.log('  - education_institution table setup:', e.message);
    }
}

module.exports = { ensureEducationTable };
