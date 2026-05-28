require('dotenv').config()

const express = require('express')
const cors = require('cors')

const app = express()

app.use(cors())
app.use(express.json())

// Initialize MySQL Pool
const db = require('./Backend/db')
require('./Backend/api/payment/payment.model')
require('./Backend/api/notification/notification.model')
require('./Backend/api/userprofile/userprofile.model')
require('./Backend/api/story/story.model')
require('./Backend/api/translator/translator.model')
require('./Backend/api/language/language_mysql.model')
require('./Backend/api/feedback/feedback_mysql.model')
// Service tables — awaited in order so service rows exist before child FK seeds run
async function initServiceTables() {
    const { ensureServiceTable }         = require('./Backend/api/service/service.model');
    const { ensureHospitalTable }        = require('./Backend/api/hospital/hospital.model');
    const { ensureLanguageCourseTable }  = require('./Backend/api/language_course/language_course.model');
    const { ensureRequiredDocumentTable }= require('./Backend/api/required_document/required_document.model');
    const { ensureEducationTable }       = require('./Backend/api/education_institution/education_institution.model');
    const { ensureAgencyTable }          = require('./Backend/api/agency/agency.mysql.model');
    const { ensureSlotTable }            = require('./Backend/api/slot/slot.model');

    await ensureServiceTable();
    await ensureHospitalTable();
    await ensureLanguageCourseTable();
    await ensureRequiredDocumentTable();
    await ensureEducationTable();
    await ensureAgencyTable();
    await ensureSlotTable();
}
initServiceTables();


app.get('/', (req, res) => {
    res.send('Backend is running!')
})

// ── Inline hospital route (no external require needed) ────────────────────────
app.get('/api/hospital', async (req, res) => {
    try {
        // Create table + seed if empty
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
        const [[{ cnt }]] = await db.query('SELECT COUNT(*) AS cnt FROM `hospital`');
        if (cnt === 0) {
            await db.query(`
                INSERT INTO \`hospital\` (\`name\`, \`specialty\`, \`discount\`, \`icon\`, \`description\`, \`sort_order\`) VALUES
                ('Cairo University Hospital',  'General & Emergency',        '50% off', '🏥', 'Egypt\\'s largest public hospital offering comprehensive emergency and general medical services with dedicated refugee support desks.', 1),
                ('Ain Shams Medical Center',   'Pediatrics & Maternity',     '40% off', '👶', 'Specialized center for children and mothers, providing prenatal care, neonatal services, and pediatric consultations.', 2),
                ('Dar Al Shifa Hospital',      'Surgical & Orthopedic',      '35% off', '🔬', 'Advanced surgical and orthopedic facility equipped with modern operating theaters and post-operative rehabilitation.', 3),
                ('Al Helal Hospital',          'Mental Health & Psychiatry', '60% off', '🧠', 'Dedicated mental health center offering therapy, counselling, and psychiatric support tailored to trauma-affected refugees.', 4),
                ('Nasser Medical Institute',   'Oncology & Chronic Disease', '45% off', '💊', 'Specialist institute for cancer treatment and long-term chronic disease management with subsidised medication programs.', 5),
                ('Alexandria Medical City',    'Dental & Ophthalmology',     '30% off', '👁️', 'Multi-specialty facility covering dental care, eye exams, corrective lenses, and minor ophthalmic surgeries.', 6)
            `);
        }
        const [rows] = await db.query('SELECT * FROM `hospital` WHERE `is_active` = 1 ORDER BY `sort_order` ASC');
        res.json({ Status: 'OK', count: rows.length, data: rows });
    } catch (e) {
        res.status(500).json({ Status: 'Error', message: e.message });
    }
});

// ✅ ALL CORRECT IMPORTS
const userRouter = require('./Backend/api/user/user.routes');
const userprofileRouter = require('./Backend/api/userprofile/userprofile.routes');
const bookingRouter = require('./Backend/api/Booking/Booking.routes');
const appointmentRouter = require('./Backend/api/appointment/appointment.routes');
const documentRouter = require('./Backend/api/document/document.routes');
const paymentRouter = require('./Backend/api/payment/payment.routes');
const notificationRouter = require('./Backend/api/notification/notification.routes');
const feedbackRouter = require('./Backend/api/feedback/feedback.routes');
const languageRouter = require('./Backend/api/language/language.routes');
const supportRouter = require('./Backend/api/support/support.routes');
const stepRouter = require('./Backend/api/step/step.routes');
const resource_centerRouter = require('./Backend/api/resource_center/resource_center.routes');
const procedureRouter = require('./Backend/api/procedure/procedure.routes');
const instructional_contentRouter = require('./Backend/api/instructional_content/instructional_content.routes');
const backupRouter = require('./Backend/api/backup/backup.routes');
const agencyRouter = require('./Backend/api/agency/agency.routes');
const donorRouter = require('./Backend/api/donor/donor.routes');
const storyRouter = require('./Backend/api/story/story.routes');
const translatorRouter = require('./Backend/api/translator/translator.routes');
const languageMysqlRouter = require('./Backend/api/language/language_mysql.routes');
const hospitalRouter = require('./Backend/api/hospital/hospital.routes');
const languageCourseRouter = require('./Backend/api/language_course/language_course.routes');
const coursePhoneRouter    = require('./Backend/api/language_course/course_phone.routes');
const requiredDocumentRouter = require('./Backend/api/required_document/required_document.routes');
const educationRouter = require('./Backend/api/education_institution/education_institution.routes');
const slotRouter      = require('./Backend/api/slot/slot.routes');
const serviceRouter   = require('./Backend/api/service/service.routes');
const languageListRouter = require('./Backend/api/language/language_list.routes');


app.use('/api/user', userRouter);
app.use('/api/userprofile', userprofileRouter);
app.use('/api/booking', bookingRouter);
app.use('/api/appointment', appointmentRouter);
app.use('/api/document', documentRouter);
app.use('/api/payment', paymentRouter);
app.use('/api/notification', notificationRouter);
app.use('/api/feedback', feedbackRouter);
app.use('/api/language', languageRouter);
app.use('/api/support', supportRouter);
app.use('/api/step', stepRouter);
app.use('/api/resource_center', resource_centerRouter);
app.use('/api/procedure', procedureRouter);
app.use('/api/instructional_content', instructional_contentRouter);
app.use('/api/backup', backupRouter);
app.use('/api/agency', agencyRouter);
app.use('/api/donor', donorRouter);
app.use('/api/story', storyRouter);
app.use('/api/translator', translatorRouter);
app.use('/api/language', languageMysqlRouter);
app.use('/api/hospital', hospitalRouter);
app.use('/api/language-course', languageCourseRouter);
app.use('/api/course-phone', coursePhoneRouter);
app.use('/api/required-document', requiredDocumentRouter);
app.use('/api/education', educationRouter);
app.use('/api/slot', slotRouter);
app.use('/api/service', serviceRouter);
app.use('/api/language-list', languageListRouter);

// Set - Content("Backend/api/user/user.routes.js"); $template
// Set - Content("Backend/api/userprofile/userprofile.routes.js"); $template
// Set - Content("Backend/api/Booking/Booking.routes.js"); $template
// Set - Content("Backend/api/appointment/appointment.routes.js"); $template
// Set - Content("Backend/api/document/document.routes.js"); $template
// Set - Content("Backend/api/payment/payment.routes.js"); $template
// Set - Content("Backend/api/notification/notification.routes.js"); $template
// Set - Content("Backend/api/feedBack/feedBack.routes.js"); $template
// Set - Content("Backend/api/language/language.routes.js"); $template
// Set - Content("Backend/api/support/support.routes.js"); $template
// Set - Content("Backend/api/step/step.routes.js"); $template
// Set - Content("Backend/api/resource_center/resource_center.routes.js"); $template
// Set - Content("Backend/api/procedure/procedure.routes.js"); $template
// Set - Content("Backend/api/instructional_content/instructiona_content.routes.js"); $template
// Set - Content("Backend/api/backup/backup.routes.js"); $template
// Set - Content("Backend/api/agency/agency.routes.js"); $template

const PORT = 5000
app.listen(PORT, () => {
    console.log(`✅ Server running on http://localhost:${PORT}`)
})

