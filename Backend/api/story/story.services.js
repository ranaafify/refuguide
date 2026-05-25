const db = require('../../db');

function mapStory(r) {
    if (!r) return null;
    return {
        story_id: r.story_id,
        user_name: r.user_name,
        user_story: r.user_story,
        nationality: r.nationality,
        user_id: r.user_id,
    };
}

const getAllStories = async () => {
    const [rows] = await db.query('SELECT * FROM `story` ORDER BY `story_id` DESC');
    return rows.map(mapStory);
};

const getStoryById = async (id) => {
    const [rows] = await db.query('SELECT * FROM `story` WHERE `story_id` = ?', [id]);
    return rows.length ? mapStory(rows[0]) : null;
};

const createStory = async ({ user_name, user_story, nationality, user_id }) => {
    const [result] = await db.query(
        'INSERT INTO `story` (`user_name`, `user_story`, `nationality`, `user_id`) VALUES (?, ?, ?, ?)',
        [user_name, user_story, nationality.toLowerCase(), user_id || null]
    );
    return getStoryById(result.insertId);
};

const deleteStory = async (id) => {
    const s = await getStoryById(id);
    if (!s) return null;
    await db.query('DELETE FROM `story` WHERE `story_id` = ?', [id]);
    return s;
};

module.exports = { getAllStories, getStoryById, createStory, deleteStory };
