const db = require('../../db');

function mapCourse(r, phones) {
    return {
        course_id: r.course_id,
        service_id: r.service_id,
        name: r.name,
        tag: r.tag,
        tag_color: r.tag_color,
        description: r.description,
        location: r.location,
        hours: r.hours,
        sort_order: r.sort_order,
        is_active: r.is_active,
        phones: phones || [],
        created_at: r.created_at,
        updated_at: r.updated_at,
    };
}

const getAll = async () => {
    const [rows] = await db.query('SELECT * FROM `language_course` WHERE `is_active` = 1 ORDER BY `sort_order` ASC');
    const [phones] = await db.query('SELECT * FROM `course_phone` ORDER BY `sort_order` ASC');
    return rows.map(r => mapCourse(r, phones.filter(p => p.course_id === r.course_id)));
};

const getById = async (id) => {
    const [rows] = await db.query('SELECT * FROM `language_course` WHERE `course_id` = ?', [id]);
    if (!rows.length) return null;
    const [phones] = await db.query('SELECT * FROM `course_phone` WHERE `course_id` = ? ORDER BY `sort_order` ASC', [id]);
    return mapCourse(rows[0], phones);
};

const create = async (data) => {
    const { service_id, name, tag, tag_color, description, location, hours, sort_order, phones } = data;
    const [result] = await db.query(
        'INSERT INTO `language_course` (`service_id`, `name`, `tag`, `tag_color`, `description`, `location`, `hours`, `sort_order`) VALUES (?, ?, ?, ?, ?, ?, ?, ?)',
        [service_id || null, name, tag || null, tag_color || null, description || null, location || null, hours || null, sort_order || 0]
    );
    const courseId = result.insertId;
    if (Array.isArray(phones)) {
        for (let i = 0; i < phones.length; i++) {
            await db.query('INSERT INTO `course_phone` (`course_id`, `label`, `number`, `sort_order`) VALUES (?, ?, ?, ?)',
                [courseId, phones[i].label, phones[i].number, i]);
        }
    }
    return getById(courseId);
};

const update = async (id, data) => {
    const fields = ['name', 'tag', 'tag_color', 'description', 'location', 'hours', 'sort_order', 'is_active', 'service_id'];
    const sets = fields.filter(f => data[f] !== undefined).map(f => `\`${f}\` = ?`);
    const vals = fields.filter(f => data[f] !== undefined).map(f => data[f]);
    if (sets.length) {
        await db.query(`UPDATE \`language_course\` SET ${sets.join(', ')} WHERE \`course_id\` = ?`, [...vals, id]);
    }
    if (Array.isArray(data.phones)) {
        await db.query('DELETE FROM `course_phone` WHERE `course_id` = ?', [id]);
        for (let i = 0; i < data.phones.length; i++) {
            await db.query('INSERT INTO `course_phone` (`course_id`, `label`, `number`, `sort_order`) VALUES (?, ?, ?, ?)',
                [id, data.phones[i].label, data.phones[i].number, i]);
        }
    }
    return getById(id);
};

const remove = async (id) => {
    const course = await getById(id);
    if (!course) return null;
    await db.query('DELETE FROM `language_course` WHERE `course_id` = ?', [id]);
    return course;
};

module.exports = { getAll, getById, create, update, remove };
