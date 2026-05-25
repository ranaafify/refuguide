const db = require('../../db');

function mapUser(user) {
    if (!user) return null;
    return {
        user_id: user.user_id,
        _id: user.user_id, // MongoDB compatibility alias
        email: user.email,
        RoleType: user.RoleType,
        AccountStatus: user.AccountStatus,
        created_at: user.created_at,
        toObject: function() { return this; } // Mock mongoose toObject
    };
}

function mapUserWithPassword(user) {
    if (!user) return null;
    return {
        user_id: user.user_id,
        _id: user.user_id, // MongoDB compatibility alias
        email: user.email,
        password: user.password,
        RoleType: user.RoleType,
        AccountStatus: user.AccountStatus,
        created_at: user.created_at,
        toObject: function() { return this; } // Mock mongoose toObject
    };
}

const getAllUsers = async () => {
    const [rows] = await db.query('SELECT * FROM `user` ORDER BY `user_id` DESC');
    return rows.map(mapUser);
};

const getUserById = async (id) => {
    if (!id) return null;
    const [rows] = await db.query('SELECT * FROM `user` WHERE `user_id` = ?', [id]);
    return rows.length ? mapUser(rows[0]) : null;
};

const getUsersByRole = async (role) => {
    const [rows] = await db.query('SELECT * FROM `user` WHERE `RoleType` = ?', [role]);
    return rows.map(mapUser);
};

const getUsersByStatus = async (status) => {
    const [rows] = await db.query('SELECT * FROM `user` WHERE `AccountStatus` = ?', [status]);
    return rows.map(mapUser);
};

const getUserByEmail = async (email) => {
    if (!email) return null;
    const [rows] = await db.query('SELECT * FROM `user` WHERE LOWER(`email`) = ?', [email.toLowerCase().trim()]);
    return rows.length ? mapUser(rows[0]) : null;
};

const getUserByEmailWithPassword = async (email) => {
    if (!email) return null;
    const [rows] = await db.query('SELECT * FROM `user` WHERE LOWER(`email`) = ?', [email.toLowerCase().trim()]);
    return rows.length ? mapUserWithPassword(rows[0]) : null;
};

const createUser = async (data) => {
    const email = (data.email || '').toLowerCase().trim();
    const password = data.password || '';
    const RoleType = data.RoleType || 'refugee';
    const AccountStatus = data.AccountStatus || 'pending verification';
    const created_at = new Date();

    const [result] = await db.query(
        'INSERT INTO `user` (`email`, `password`, `RoleType`, `AccountStatus`, `created_at`) VALUES (?, ?, ?, ?, ?)',
        [email, password, RoleType, AccountStatus, created_at]
    );

    const insertId = result.insertId;
    return await getUserById(insertId);
};

const createManyUsers = async (dataList) => {
    const created = [];
    for (let data of dataList) {
        const user = await createUser(data);
        created.push(user);
    }
    return created;
};

const updateUser = async (id, data) => {
    const fields = [];
    const values = [];

    if (data.email !== undefined) {
        fields.push('`email` = ?');
        values.push(data.email.toLowerCase().trim());
    }
    if (data.password !== undefined) {
        fields.push('`password` = ?');
        values.push(data.password);
    }
    if (data.RoleType !== undefined) {
        fields.push('`RoleType` = ?');
        values.push(data.RoleType);
    }
    if (data.AccountStatus !== undefined) {
        fields.push('`AccountStatus` = ?');
        values.push(data.AccountStatus);
    }

    if (fields.length === 0) {
        return await getUserById(id);
    }

    values.push(id);
    await db.query(`UPDATE \`user\` SET ${fields.join(', ')} WHERE \`user_id\` = ?`, values);
    return await getUserById(id);
};

const deleteUser = async (id) => {
    const user = await getUserById(id);
    if (!user) return null;
    await db.query('DELETE FROM `user` WHERE `user_id` = ?', [id]);
    return user;
};

module.exports = {
    getAllUsers,
    getUserById,
    getUsersByRole,
    getUsersByStatus,
    getUserByEmail,
    getUserByEmailWithPassword,
    createUser,
    createManyUsers,
    updateUser,
    deleteUser
};
