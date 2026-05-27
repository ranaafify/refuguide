const db = require('../../db');

function mapProfile(profile) {
    if (!profile) return null;
    return {
        ProfileID: profile.ProfileID,
        _id: profile.ProfileID, // MongoDB compatibility alias
        first_name: profile.first_name,
        last_name: profile.last_name,
        phone_number: profile['Phone Number'] || null,
        profile_picture: profile.ProfilePicture || null,
        user_location: profile.user_Location || null,
        user_id: profile.user_id,
        language_id: profile.language_id,
        nationality: profile.nationality || null,
        status: profile.status || null,
        specialty_language: profile.specialty_language || null,
        language_list_id: profile.language_list_id || null,
    };
}

const getAllProfiles = async () => {
    const [rows] = await db.query('SELECT * FROM `userprofile` ORDER BY `ProfileID` DESC');
    return rows.map(mapProfile);
};

const getProfileById = async (id) => {
    if (!id) return null;
    const [rows] = await db.query('SELECT * FROM `userprofile` WHERE `ProfileID` = ?', [id]);
    return rows.length ? mapProfile(rows[0]) : null;
};

const getProfileByUserId = async (userId) => {
    if (!userId) return null;
    const [rows] = await db.query('SELECT * FROM `userprofile` WHERE `user_id` = ?', [userId]);
    return rows.length ? mapProfile(rows[0]) : null;
};

const createProfile = async (data) => {
    const first_name = data.first_name || '';
    const last_name = data.last_name || '';
    const phone_number = data.phone_number || data['Phone Number'] || null;
    const profile_picture = data.profile_picture || data.ProfilePicture || null;
    const user_location = data.user_location || data.user_Location || null;
    const user_id = data.user_id || null;
    const language_id = data.language_id || null;

    const [result] = await db.query(
        'INSERT INTO `userprofile` (`first_name`, `last_name`, `Phone Number`, `ProfilePicture`, `user_Location`, `user_id`, `language_id`) VALUES (?, ?, ?, ?, ?, ?, ?)',
        [first_name, last_name, phone_number, profile_picture, user_location, user_id, language_id]
    );

    const insertId = result.insertId;
    return await getProfileById(insertId);
};

const updateProfile = async (id, data) => {
    const fields = [];
    const values = [];

    if (data.first_name !== undefined) {
        fields.push('`first_name` = ?');
        values.push(data.first_name);
    }
    if (data.last_name !== undefined) {
        fields.push('`last_name` = ?');
        values.push(data.last_name);
    }
    if (data.phone_number !== undefined || data['Phone Number'] !== undefined) {
        fields.push('`Phone Number` = ?');
        values.push(data.phone_number !== undefined ? data.phone_number : data['Phone Number']);
    }
    if (data.profile_picture !== undefined || data.ProfilePicture !== undefined) {
        fields.push('`ProfilePicture` = ?');
        values.push(data.profile_picture !== undefined ? data.profile_picture : data.ProfilePicture);
    }
    if (data.user_location !== undefined || data.user_Location !== undefined) {
        fields.push('`user_Location` = ?');
        values.push(data.user_location !== undefined ? data.user_location : data.user_Location);
    }
    if (data.user_id !== undefined) {
        fields.push('`user_id` = ?');
        values.push(data.user_id);
    }
    if (data.language_id !== undefined) {
        fields.push('`language_id` = ?');
        values.push(data.language_id);
    }
    if (data.nationality !== undefined) {
        fields.push('`nationality` = ?');
        values.push(data.nationality);
    }
    if (data.status !== undefined) {
        fields.push('`status` = ?');
        values.push(data.status);
    }
    if (data.specialty_language !== undefined) {
        fields.push('`specialty_language` = ?');
        values.push(data.specialty_language);
    }
    if (data.language_list_id !== undefined) {
        fields.push('`language_list_id` = ?');
        values.push(data.language_list_id);
    }

    if (fields.length === 0) {
        return await getProfileById(id);
    }

    values.push(id);
    await db.query(`UPDATE \`userprofile\` SET ${fields.join(', ')} WHERE \`ProfileID\` = ?`, values);
    return await getProfileById(id);
};

const deleteProfile = async (id) => {
    const profile = await getProfileById(id);
    if (!profile) return null;
    await db.query('DELETE FROM `userprofile` WHERE `ProfileID` = ?', [id]);
    return profile;
};

module.exports = {
    getAllProfiles,
    getProfileById,
    getProfileByUserId,
    createProfile,
    updateProfile,
    deleteProfile
};
