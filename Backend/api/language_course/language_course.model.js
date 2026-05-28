const db = require('../../db');

async function ensureLanguageCourseTable() {
    try {
        await db.query(`
            CREATE TABLE IF NOT EXISTS \`language_course\` (
                \`course_id\`   INT AUTO_INCREMENT PRIMARY KEY,
                \`service_id\`  INT NULL,
                \`name\`        VARCHAR(255) NOT NULL UNIQUE,
                \`tag\`         VARCHAR(100),
                \`tag_color\`   VARCHAR(20),
                \`description\` TEXT,
                \`location\`    VARCHAR(255),
                \`hours\`       VARCHAR(255),
                \`sort_order\`  INT DEFAULT 0,
                \`is_active\`   TINYINT(1) DEFAULT 1,
                \`created_at\`  DATETIME DEFAULT CURRENT_TIMESTAMP,
                \`updated_at\`  DATETIME DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
                FOREIGN KEY (\`service_id\`) REFERENCES \`service\`(\`service_id\`) ON DELETE SET NULL
            )
        `);

        await db.query(`
            CREATE TABLE IF NOT EXISTS \`course_phone\` (
                \`phone_id\`   INT AUTO_INCREMENT PRIMARY KEY,
                \`course_id\`  INT NOT NULL,
                \`label\`      VARCHAR(100),
                \`number\`     VARCHAR(50),
                \`sort_order\` INT DEFAULT 0,
                FOREIGN KEY (\`course_id\`) REFERENCES \`language_course\`(\`course_id\`) ON DELETE CASCADE
            )
        `);

        const [[svcRow]] = await db.query("SELECT service_id FROM `service` WHERE service_key = 'arabic'");
        const sid = svcRow?.service_id || null;

        const courses = [
            {
                name: "St. Andrew's Refugee Services (StARS)",
                tag: 'UNHCR Partner', tag_color: '#0891b2',
                description: "The most directly relevant option for refugees. StARS offers various levels of Arabic, English, and IT courses to adult refugees. They specifically support Eritrean, Sudanese, and Syrian communities with hotlines staffed in multiple languages.",
                location: null, hours: null, sort_order: 1,
                phones: [
                    { label: 'Arabic / English / Tigrinya', number: '01033348659' },
                    { label: 'Arabic / English / Somali / Amharic', number: '01064400281' },
                ],
            },
            {
                name: 'Catholic Relief Services (CRS)',
                tag: 'UNHCR Partner', tag_color: '#0891b2',
                description: 'CRS offers Arabic and English language classes, tutoring assistance programmes, and vocational training. You must be UNHCR-registered to access most services.',
                location: 'Maadi: Building 33, Street 106, Hadyek El-Maadi',
                hours: 'Sunday – Thursday, 9:00 am – 3:00 pm', sort_order: 2,
                phones: [
                    { label: 'Education Hotline', number: '01285003114' },
                    { label: 'Education Hotline', number: '01030499923' },
                ],
            },
            {
                name: 'Caritas Egypt',
                tag: 'Social Integration', tag_color: '#7c3aed',
                description: '"Learning and Employability Opportunities" for vulnerable refugees. They work with Syrian, Sudanese, and other refugee communities, offering social integration support alongside language courses.',
                location: 'Nasr City: 15 Mohamed Youssef Moussa Street',
                hours: 'Monday – Friday, 8:30 am – 3:30 pm', sort_order: 3,
                phones: [
                    { label: 'Main', number: '02 2796 1441' },
                    { label: 'Alt',  number: '02 2796 1771' },
                ],
            },
            {
                name: 'Anchor Institute',
                tag: 'Tailored Lessons', tag_color: '#d97706',
                description: "Provides Egyptian Arabic ('Amiya) and Modern Standard Arabic (MSA) courses in Cairo. Their Egyptian Arabic course is designed for students, expats, and foreigners. Teachers tailor lessons to each student's individual needs, language goals, and learning style.",
                location: null, hours: null, sort_order: 4, phones: [],
            },
            {
                name: 'Arab Academy (Arabic in Cairo)',
                tag: 'Gov. Certified since 1997', tag_color: '#922b21',
                description: 'Certified and licensed by the Egyptian government since 1997. Offers immersive Arabic programs including one semester, a full year, or summer programs. They also design custom study-abroad Arabic immersion programs.',
                location: null, hours: null, sort_order: 5, phones: [],
            },
            {
                name: 'UCAN Institute',
                tag: 'Evening Classes', tag_color: '#475569',
                description: 'Offers evening Arabic classes in Cairo — structured and immersive — covering both Modern Standard Arabic and Egyptian Colloquial Arabic. Evening classes are designed for people with daytime commitments.',
                location: null, hours: null, sort_order: 6, phones: [],
            },
            {
                name: 'AUC Arabic Language Institute (ALI)',
                tag: 'Academic / Formal', tag_color: '#1a5276',
                description: "The American University in Cairo's Arabic Language Institute is one of the oldest language and culture hubs in the Middle East. Teaches Modern Standard Arabic and Egyptian Colloquial Arabic at elementary, intermediate, and advanced levels.",
                location: null, hours: null, sort_order: 7, phones: [],
            },
        ];

        for (const c of courses) {
            const [result] = await db.query(
                'INSERT IGNORE INTO `language_course` (`service_id`, `name`, `tag`, `tag_color`, `description`, `location`, `hours`, `sort_order`) VALUES (?, ?, ?, ?, ?, ?, ?, ?)',
                [sid, c.name, c.tag, c.tag_color, c.description, c.location, c.hours, c.sort_order]
            );
            // Only insert phones if this was a new row (insertId > 0 means inserted)
            if (result.insertId && c.phones.length) {
                for (let i = 0; i < c.phones.length; i++) {
                    await db.query(
                        'INSERT INTO `course_phone` (`course_id`, `label`, `number`, `sort_order`) VALUES (?, ?, ?, ?)',
                        [result.insertId, c.phones[i].label, c.phones[i].number, i]
                    );
                }
            }
        }

        console.log('  - language_course table ready');
    } catch (e) {
        console.log('  - language_course table setup:', e.message);
    }
}

module.exports = { ensureLanguageCourseTable };
