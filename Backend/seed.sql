-- ============================================================
--  RefuGuide — Seed File
--  Run this once in phpMyAdmin to populate all service tables.
--  Uses INSERT IGNORE so re-running will never create duplicates.
-- ============================================================

-- ── 1. service ───────────────────────────────────────────────
CREATE TABLE IF NOT EXISTS `service` (
    `service_id`  INT AUTO_INCREMENT PRIMARY KEY,
    `service_key` VARCHAR(50) UNIQUE NOT NULL,
    `title`       VARCHAR(255) NOT NULL,
    `description` TEXT,
    `icon`        VARCHAR(50),
    `color`       VARCHAR(20),
    `sort_order`  INT DEFAULT 0,
    `is_active`   TINYINT(1) DEFAULT 1,
    `created_at`  DATETIME DEFAULT CURRENT_TIMESTAMP,
    `updated_at`  DATETIME DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP
);

INSERT IGNORE INTO `service` (`service_key`, `title`, `description`, `icon`, `color`, `sort_order`) VALUES
('requireddocs', 'Required Documents & Permits',       'Learn which documents you need as a refugee in Egypt UNHCR cards, residency permits, and more.', '📋', '#1B2F4E', 1),
('docs',         'Document Processing',                'Complete official paperwork online from the comfort of your home.',                               '📄', '#1a5276', 2),
('unhcr',        'UNHCR Appointments',                 'Schedule and manage your official UNHCR registration appointments.',                              '🏛️', '#117a65', 3),
('translator',   'Translator Services',                'Connect with certified translators for documents and appointments.',                              '🌐', '#154360', 4),
('arabic',       'Arabic Language Courses',            'Certified Arabic and language programmes in Cairo for refugees and newcomers.',                   '📚', '#7d6608', 5),
('healthcare',   'Healthcare & Hospital Referrals',    'Access our network of partner hospitals offering refugee-friendly services.',                     '🏥', '#922b21', 6),
('education',    'Education — Universities & Schools','Access universities, schools, and education programs available to refugees in Egypt.',             '🎓', '#1e40af', 7);



CREATE TABLE IF NOT EXISTS `hospital` (
    `hospital_id` INT AUTO_INCREMENT PRIMARY KEY,
    `service_id`  INT NULL,
    `name`        VARCHAR(255) NOT NULL UNIQUE,
    `specialty`   VARCHAR(255),
    `discount`    VARCHAR(50),
    `icon`        VARCHAR(50),
    `description` TEXT,
    `sort_order`  INT DEFAULT 0,
    `is_active`   TINYINT(1) DEFAULT 1,
    `created_at`  DATETIME DEFAULT CURRENT_TIMESTAMP,
    `updated_at`  DATETIME DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
    FOREIGN KEY (`service_id`) REFERENCES `service`(`service_id`) ON DELETE SET NULL
);

INSERT IGNORE INTO `hospital` (`service_id`, `name`, `specialty`, `discount`, `icon`, `description`, `sort_order`) VALUES
((SELECT service_id FROM `service` WHERE service_key = 'healthcare'), 'Cairo University Hospital',  'General & Emergency',        '50% off', '🏥', 'Egypt''s largest public hospital offering comprehensive emergency and general medical services with dedicated refugee support desks.', 1),
((SELECT service_id FROM `service` WHERE service_key = 'healthcare'), 'Ain Shams Medical Center',   'Pediatrics & Maternity',     '40% off', '👶', 'Specialized center for children and mothers, providing prenatal care, neonatal services, and pediatric consultations.',           2),
((SELECT service_id FROM `service` WHERE service_key = 'healthcare'), 'Dar Al Shifa Hospital',      'Surgical & Orthopedic',      '35% off', '🔬', 'Advanced surgical and orthopedic facility equipped with modern operating theaters and post-operative rehabilitation.',            3),
((SELECT service_id FROM `service` WHERE service_key = 'healthcare'), 'Al Helal Hospital',          'Mental Health & Psychiatry', '60% off', '🧠', 'Dedicated mental health center offering therapy, counselling, and psychiatric support tailored to trauma-affected refugees.',      4),
((SELECT service_id FROM `service` WHERE service_key = 'healthcare'), 'Nasser Medical Institute',   'Oncology & Chronic Disease', '45% off', '💊', 'Specialist institute for cancer treatment and long-term chronic disease management with subsidised medication programs.',           5),
((SELECT service_id FROM `service` WHERE service_key = 'healthcare'), 'Alexandria Medical City',    'Dental & Ophthalmology',     '30% off', '👁️','Multi-specialty facility covering dental care, eye exams, corrective lenses, and minor ophthalmic surgeries.',                   6);



CREATE TABLE IF NOT EXISTS `language_course` (
    `course_id`   INT AUTO_INCREMENT PRIMARY KEY,
    `service_id`  INT NULL,
    `name`        VARCHAR(255) NOT NULL UNIQUE,
    `tag`         VARCHAR(100),
    `tag_color`   VARCHAR(20),
    `description` TEXT,
    `location`    VARCHAR(255),
    `hours`       VARCHAR(255),
    `sort_order`  INT DEFAULT 0,
    `is_active`   TINYINT(1) DEFAULT 1,
    `created_at`  DATETIME DEFAULT CURRENT_TIMESTAMP,
    `updated_at`  DATETIME DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
    FOREIGN KEY (`service_id`) REFERENCES `service`(`service_id`) ON DELETE SET NULL
);

INSERT IGNORE INTO `language_course` (`service_id`, `name`, `tag`, `tag_color`, `description`, `location`, `hours`, `sort_order`) VALUES
((SELECT service_id FROM `service` WHERE service_key = 'arabic'), 'St. Andrew''s Refugee Services (StARS)', 'UNHCR Partner',          '#0891b2', 'The most directly relevant option for refugees. StARS offers various levels of Arabic, English, and IT courses to adult refugees. They specifically support Eritrean, Sudanese, and Syrian communities with hotlines staffed in multiple languages.', NULL, NULL, 1),
((SELECT service_id FROM `service` WHERE service_key = 'arabic'), 'Catholic Relief Services (CRS)',         'UNHCR Partner',          '#0891b2', 'CRS offers Arabic and English language classes, tutoring assistance programmes, and vocational training. You must be UNHCR-registered to access most services.', 'Maadi: Building 33, Street 106, Hadyek El-Maadi', 'Sunday – Thursday, 9:00 am – 3:00 pm', 2),
((SELECT service_id FROM `service` WHERE service_key = 'arabic'), 'Caritas Egypt',                          'Social Integration',     '#7c3aed', '"Learning and Employability Opportunities" for vulnerable refugees. They work with Syrian, Sudanese, and other refugee communities, offering social integration support alongside language courses.', 'Nasr City: 15 Mohamed Youssef Moussa Street', 'Monday – Friday, 8:30 am – 3:30 pm', 3),
((SELECT service_id FROM `service` WHERE service_key = 'arabic'), 'Anchor Institute',                       'Tailored Lessons',       '#d97706', 'Provides Egyptian Arabic (''Amiya) and Modern Standard Arabic (MSA) courses in Cairo. Their Egyptian Arabic course is designed for students, expats, and foreigners. Teachers tailor lessons to each student''s individual needs, language goals, and learning style.', NULL, NULL, 4),
((SELECT service_id FROM `service` WHERE service_key = 'arabic'), 'Arab Academy (Arabic in Cairo)',          'Gov. Certified since 1997','#922b21','Certified and licensed by the Egyptian government since 1997. Offers immersive Arabic programs including one semester, a full year, or summer programs. They also design custom study-abroad Arabic immersion programs.', NULL, NULL, 5),
((SELECT service_id FROM `service` WHERE service_key = 'arabic'), 'UCAN Institute',                         'Evening Classes',         '#475569', 'Offers evening Arabic classes in Cairo — structured and immersive — covering both Modern Standard Arabic and Egyptian Colloquial Arabic. Evening classes are designed for people with daytime commitments.', NULL, NULL, 6),
((SELECT service_id FROM `service` WHERE service_key = 'arabic'), 'AUC Arabic Language Institute (ALI)',    'Academic / Formal',      '#1a5276', 'The American University in Cairo''s Arabic Language Institute is one of the oldest language and culture hubs in the Middle East. Teaches Modern Standard Arabic and Egyptian Colloquial Arabic at elementary, intermediate, and advanced levels.', NULL, NULL, 7);



CREATE TABLE IF NOT EXISTS `course_phone` (
    `phone_id`   INT AUTO_INCREMENT PRIMARY KEY,
    `course_id`  INT NOT NULL,
    `label`      VARCHAR(100),
    `number`     VARCHAR(50),
    `sort_order` INT DEFAULT 0,
    FOREIGN KEY (`course_id`) REFERENCES `language_course`(`course_id`) ON DELETE CASCADE
);


INSERT INTO `course_phone` (`course_id`, `label`, `number`, `sort_order`)
SELECT c.course_id, 'Arabic / English / Tigrinya', '01033348659', 0
FROM `language_course` c WHERE c.name = 'St. Andrew''s Refugee Services (StARS)'
  AND NOT EXISTS (SELECT 1 FROM `course_phone` WHERE course_id = c.course_id AND number = '01033348659');

INSERT INTO `course_phone` (`course_id`, `label`, `number`, `sort_order`)
SELECT c.course_id, 'Arabic / English / Somali / Amharic', '01064400281', 1
FROM `language_course` c WHERE c.name = 'St. Andrew''s Refugee Services (StARS)'
  AND NOT EXISTS (SELECT 1 FROM `course_phone` WHERE course_id = c.course_id AND number = '01064400281');


INSERT INTO `course_phone` (`course_id`, `label`, `number`, `sort_order`)
SELECT c.course_id, 'Education Hotline', '01285003114', 0
FROM `language_course` c WHERE c.name = 'Catholic Relief Services (CRS)'
  AND NOT EXISTS (SELECT 1 FROM `course_phone` WHERE course_id = c.course_id AND number = '01285003114');

INSERT INTO `course_phone` (`course_id`, `label`, `number`, `sort_order`)
SELECT c.course_id, 'Education Hotline', '01030499923', 1
FROM `language_course` c WHERE c.name = 'Catholic Relief Services (CRS)'
  AND NOT EXISTS (SELECT 1 FROM `course_phone` WHERE course_id = c.course_id AND number = '01030499923');


INSERT INTO `course_phone` (`course_id`, `label`, `number`, `sort_order`)
SELECT c.course_id, 'Main', '02 2796 1441', 0
FROM `language_course` c WHERE c.name = 'Caritas Egypt'
  AND NOT EXISTS (SELECT 1 FROM `course_phone` WHERE course_id = c.course_id AND number = '02 2796 1441');

INSERT INTO `course_phone` (`course_id`, `label`, `number`, `sort_order`)
SELECT c.course_id, 'Alt', '02 2796 1771', 1
FROM `language_course` c WHERE c.name = 'Caritas Egypt'
  AND NOT EXISTS (SELECT 1 FROM `course_phone` WHERE course_id = c.course_id AND number = '02 2796 1771');



CREATE TABLE IF NOT EXISTS `required_document` (
    `doc_id`      INT AUTO_INCREMENT PRIMARY KEY,
    `service_id`  INT NULL,
    `category`    VARCHAR(100) NOT NULL,
    `title`       VARCHAR(255) NOT NULL UNIQUE,
    `subtitle`    VARCHAR(255),
    `badge`       VARCHAR(50),
    `badge_color` VARCHAR(20),
    `badge_bg`    VARCHAR(20),
    `icon`        VARCHAR(50),
    `icon_bg`     VARCHAR(20),
    `description` TEXT,
    `sort_order`  INT DEFAULT 0,
    `is_active`   TINYINT(1) DEFAULT 1,
    `created_at`  DATETIME DEFAULT CURRENT_TIMESTAMP,
    `updated_at`  DATETIME DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
    FOREIGN KEY (`service_id`) REFERENCES `service`(`service_id`) ON DELETE SET NULL
);

INSERT IGNORE INTO `required_document` (`service_id`, `category`, `title`, `subtitle`, `badge`, `badge_color`, `badge_bg`, `icon`, `icon_bg`, `description`, `sort_order`) VALUES
((SELECT service_id FROM `service` WHERE service_key = 'requireddocs'), 'UNHCR Cards',           'White Certificate',  'Initial Registration',            '~6 mo',   '#64748b', '#f1f5f9', '📋', '#eaf0f6', 'Issued when you register with UNHCR but don''t yet have complete identity documents. Valid ~6 months.',                                                          1),
((SELECT service_id FROM `service` WHERE service_key = 'requireddocs'), 'UNHCR Cards',           'Yellow Card',        'Asylum Seeker',                   '~18 mo',  '#92400e', '#fef3c7', '🌍', '#fef9ec', 'For asylum seekers under review. Requires passport or official ID with photo and nationality. Valid ~18 months.',                                              2),
((SELECT service_id FROM `service` WHERE service_key = 'requireddocs'), 'UNHCR Cards',           'Blue Card',          'Recognized Refugee',              '~3 yrs',  '#64748b', '#f1f5f9', '🔵', '#eff6ff', 'Issued after UNHCR officially recognizes your refugee status following review and approval. Valid ~3 years.',                                                   3),
((SELECT service_id FROM `service` WHERE service_key = 'requireddocs'), 'Residency & Licenses',  'Residency Permit',   'Egyptian Immigration Authority',  'Required', '#065f46', '#d1fae5', '🏠', '#f0fdf4', 'Requires passport, UNHCR card (any type), personal photos, and attendance at the immigration office.',                                                          4),
((SELECT service_id FROM `service` WHERE service_key = 'requireddocs'), 'Residency & Licenses',  'Driver''s License',  'Requires valid residency',        '18+ yrs', '#92400e', '#fef3c7', '🚗', '#fff7ed', 'Available to refugees with a valid residency permit. Requires medical exam, driving test, and being 18 or older.',                                               5);



CREATE TABLE IF NOT EXISTS `education_institution` (
    `institution_id` INT AUTO_INCREMENT PRIMARY KEY,
    `service_id`     INT NULL,
    `type`           ENUM('university','school') NOT NULL,
    `name`           VARCHAR(255) NOT NULL UNIQUE,
    `tag`            VARCHAR(100),
    `tag_color`      VARCHAR(20),
    `icon`           VARCHAR(50),
    `description`    TEXT,
    `location`       VARCHAR(255),
    `phone`          VARCHAR(100),
    `website`        VARCHAR(255),
    `hours`          VARCHAR(255),
    `fees`           VARCHAR(100),
    `sort_order`     INT DEFAULT 0,
    `is_active`      TINYINT(1) DEFAULT 1,
    `created_at`     DATETIME DEFAULT CURRENT_TIMESTAMP,
    `updated_at`     DATETIME DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
    FOREIGN KEY (`service_id`) REFERENCES `service`(`service_id`) ON DELETE SET NULL
);

INSERT IGNORE INTO `education_institution` (`service_id`, `type`, `name`, `tag`, `tag_color`, `icon`, `description`, `location`, `phone`, `website`, `hours`, `fees`, `sort_order`) VALUES
((SELECT service_id FROM `service` WHERE service_key = 'education'), 'university', 'Cairo University',                          'Public',                  '#1a5276', '🎓', 'Egypt''s largest and most prestigious public university. Accepts UNHCR-registered refugees with subsidized or waived tuition fees. Offers undergraduate and postgraduate programs across faculties of law, medicine, engineering, arts, and sciences.',              'Giza, Cairo',               NULL, NULL, NULL, 'Subsidized',              1),
((SELECT service_id FROM `service` WHERE service_key = 'education'), 'university', 'Ain Shams University',                      'Public',                  '#1a5276', '🎓', 'Major public university in Cairo with a dedicated international students office. Provides pathways for refugees to enroll in academic programs. Faculties include commerce, education, science, engineering, and medicine.',                                         'Abbassia, Cairo',            NULL, NULL, NULL, 'Subsidized',              2),
((SELECT service_id FROM `service` WHERE service_key = 'education'), 'university', 'Alexandria University',                     'Public',                  '#1a5276', '🎓', 'Premier public university on the Mediterranean coast. Open to UNHCR-registered refugees across a broad range of disciplines. Known for its strong medicine, pharmacy, and engineering programs.',                                                                    'Alexandria',                 NULL, NULL, NULL, 'Subsidized',              3),
((SELECT service_id FROM `service` WHERE service_key = 'education'), 'university', 'American University in Cairo (AUC)',        'Private / Scholarship',   '#7c3aed', '🏛️','Leading private English-language university offering the Refugee Education Initiative, which provides partial and full scholarships for registered refugees. Strong programs in social sciences, business, and humanities.',                                         'New Cairo',                  NULL, NULL, NULL, 'Scholarship available',   4),
((SELECT service_id FROM `service` WHERE service_key = 'education'), 'university', 'German University in Cairo (GUC)',          'Private',                 '#d97706', '🏛️','German-Egyptian private university offering European-style education in engineering, applied sciences, management, and pharmacy. Partners with DAAD for refugee student support programs.',                                                                            'New Cairo',                  NULL, NULL, NULL, 'Partial scholarship',     5),
((SELECT service_id FROM `service` WHERE service_key = 'education'), 'university', 'Helwan University',                        'Public',                  '#1a5276', '🎓', 'Affordable public university with a wide range of technical and applied programs including fine arts, engineering, music, and social work. Known for its inclusive enrollment policies toward refugee students.',                                                        'Helwan, Cairo',              NULL, NULL, NULL, 'Low cost',                6),
((SELECT service_id FROM `service` WHERE service_key = 'education'), 'university', 'Mansoura University',                      'Public',                  '#1a5276', '🎓', 'Well-established public university in the Nile Delta region. Offers medical, engineering, and science programs with lower living costs than Cairo. Accepts refugees with valid UNHCR documentation.',                                                                 'Mansoura, Dakahlia',         NULL, NULL, NULL, 'Subsidized',              7),
((SELECT service_id FROM `service` WHERE service_key = 'education'), 'university', 'Arab Academy for Science & Technology',    'Semi-Public',             '#0891b2', '⚓', 'Specializes in maritime transport, technology, and management. Regionally recognized degrees and partnerships with Arab countries. Offers competitive programs in engineering, computing, and business.',                                                               'Alexandria & Cairo',         NULL, NULL, NULL, 'Varies',                  8),
((SELECT service_id FROM `service` WHERE service_key = 'education'), 'school',     'Egyptian Public Schools (Ministry of Education)', 'Government — Free', '#16a34a', '🏫', 'Refugee children aged 6–18 are entitled to enroll in Egyptian public schools free of charge under government policy. Instruction is in Arabic. UNHCR registration or a valid document is required for enrollment at most schools.',                            'Nationwide',                 NULL, NULL, NULL, 'Free',                    1),
((SELECT service_id FROM `service` WHERE service_key = 'education'), 'school',     'UNHCR Community Learning Centers',         'UNHCR Partner — Free',    '#0891b2', '📚', 'UNHCR-supported non-formal education centers offering Arabic literacy, numeracy, and life-skills classes for out-of-school refugee children. Bridge programs help children re-integrate into formal schooling.',                                               'Cairo, Alexandria, Damietta', NULL, NULL, NULL, 'Free',                   2),
((SELECT service_id FROM `service` WHERE service_key = 'education'), 'school',     'St. Andrew''s Refugee Services (StARS) — Children''s Program', 'UNHCR Partner — Free', '#0891b2', '⭐', 'Offers tutoring, school support, and after-school programs for refugee children. Helps with school enrollment paperwork and provides school supplies. Targeted support for Sudanese, Syrian, and Eritrean children.', 'Zamalek, Cairo', '01033348659', NULL, 'Sunday – Thursday, 9:00 am – 4:00 pm', 'Free', 3),
((SELECT service_id FROM `service` WHERE service_key = 'education'), 'school',     'Caritas Egypt — Education Program',        'NGO — Subsidized',        '#7c3aed', '✝️', 'Provides subsidized schooling, tutoring support, and school-readiness classes for refugee and vulnerable migrant children. Works alongside its social integration program to support whole families.',                                                           'Nasr City, Cairo',           '02 2796 1441', NULL, 'Monday – Friday, 8:30 am – 3:30 pm', 'Subsidized', 4),
((SELECT service_id FROM `service` WHERE service_key = 'education'), 'school',     'Catholic Relief Services (CRS) — Education', 'UNHCR Partner — Free',  '#0891b2', '📖', 'CRS runs tutoring assistance programs and school-supply distribution for UNHCR-registered refugee children. Focuses on keeping children in school and supporting academic performance.',                                                                         'Maadi, Cairo',               '01285003114', NULL, 'Sunday – Thursday, 9:00 am – 3:00 pm', 'Free for registered refugees', 5),
((SELECT service_id FROM `service` WHERE service_key = 'education'), 'school',     'Educate Me Foundation',                    'Egyptian NGO',            '#d97706', '💡', 'Egyptian NGO that supports marginalized children including refugees through school enrollment, psychosocial support, and after-school tutoring. Partners with community centers across Greater Cairo.',                                                          'Greater Cairo',              NULL, NULL, NULL, 'Free',                    6),
((SELECT service_id FROM `service` WHERE service_key = 'education'), 'school',     'International Community School (ICS)',     'Private / International', '#922b21', '🌍', 'English-language international school offering the British curriculum from KG to Grade 12. Accepts refugee children and offers need-based fee reductions in some cases. Strong arts and STEM programs.',                                                      'Maadi, Cairo',               NULL, NULL, NULL, 'Fee-based (reductions available)', 7),
((SELECT service_id FROM `service` WHERE service_key = 'education'), 'school',     'Sawiris Foundation Education Support',    'Foundation Grant',        '#475569', '🤝', 'The Sawiris Foundation supports education initiatives for underprivileged students in Egypt, including refugees. Provides scholarships and school-supply grants through partner organizations.',                                                              'Cairo',                      NULL, NULL, NULL, 'Scholarship / Grant',     8);
