const db = require('../../db');

function map(r) {
    return {
        doc_id: r.doc_id,
        service_id: r.service_id,
        category: r.category,
        title: r.title,
        subtitle: r.subtitle,
        badge: r.badge,
        badge_color: r.badge_color,
        badge_bg: r.badge_bg,
        icon: r.icon,
        icon_bg: r.icon_bg,
        description: r.description,
        sort_order: r.sort_order,
        is_active: r.is_active,
        created_at: r.created_at,
        updated_at: r.updated_at,
    };
}

const getAll = async () => {
    const [rows] = await db.query('SELECT * FROM `required_document` WHERE `is_active` = 1 ORDER BY `sort_order` ASC');
    return rows.map(map);
};

const getByCategory = async (category) => {
    const [rows] = await db.query('SELECT * FROM `required_document` WHERE `is_active` = 1 AND `category` = ? ORDER BY `sort_order` ASC', [category]);
    return rows.map(map);
};

const getById = async (id) => {
    const [rows] = await db.query('SELECT * FROM `required_document` WHERE `doc_id` = ?', [id]);
    return rows.length ? map(rows[0]) : null;
};

const create = async (data) => {
    const { service_id, category, title, subtitle, badge, badge_color, badge_bg, icon, icon_bg, description, sort_order } = data;
    if (!category || !title) throw new Error('category and title are required');
    const [result] = await db.query(
        'INSERT INTO `required_document` (`service_id`, `category`, `title`, `subtitle`, `badge`, `badge_color`, `badge_bg`, `icon`, `icon_bg`, `description`, `sort_order`) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)',
        [service_id || null, category, title, subtitle || null, badge || null, badge_color || null, badge_bg || null, icon || null, icon_bg || null, description || null, sort_order || 0]
    );
    return getById(result.insertId);
};

const update = async (id, data) => {
    const fields = ['category', 'title', 'subtitle', 'badge', 'badge_color', 'badge_bg', 'icon', 'icon_bg', 'description', 'sort_order', 'is_active', 'service_id'];
    const sets = fields.filter(f => data[f] !== undefined).map(f => `\`${f}\` = ?`);
    const vals = fields.filter(f => data[f] !== undefined).map(f => data[f]);
    if (!sets.length) return getById(id);
    await db.query(`UPDATE \`required_document\` SET ${sets.join(', ')} WHERE \`doc_id\` = ?`, [...vals, id]);
    return getById(id);
};

const remove = async (id) => {
    const doc = await getById(id);
    if (!doc) return null;
    await db.query('DELETE FROM `required_document` WHERE `doc_id` = ?', [id]);
    return doc;
};

module.exports = { getAll, getByCategory, getById, create, update, remove };
