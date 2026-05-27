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


app.get('/', (req, res) => {
    res.send('Backend is running!')
})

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

