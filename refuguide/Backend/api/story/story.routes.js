const express = require('express');
const router = express.Router();
const storyServices = require('./story.services');

// GET all stories
router.get('/', async (req, res) => {
    try {
        const stories = await storyServices.getAllStories();
        res.status(200).json({ Status: 'OK', count: stories.length, data: stories });
    } catch (error) {
        res.status(500).json({ Status: 'Error', message: error.message });
    }
});

// GET story by id
router.get('/find', async (req, res) => {
    try {
        const story = await storyServices.getStoryById(req.query.id);
        if (!story) return res.status(404).json({ Status: 'Error', message: 'Story not found' });
        res.status(200).json({ Status: 'OK', data: story });
    } catch (error) {
        res.status(500).json({ Status: 'Error', message: error.message });
    }
});

// POST create story
router.post('/', async (req, res) => {
    try {
        const { user_name, user_story, nationality, user_id } = req.body;
        if (!user_name || !user_story || !nationality) {
            return res.status(400).json({ Status: 'Error', message: 'user_name, user_story and nationality are required' });
        }
        const validNationalities = ['syria', 'eritrea', 'sudan'];
        if (!validNationalities.includes(nationality.toLowerCase())) {
            return res.status(400).json({ Status: 'Error', message: 'Nationality must be Syria, Eritrea, or Sudan' });
        }
        const story = await storyServices.createStory({ user_name, user_story, nationality, user_id });
        res.status(201).json({ Status: 'OK', message: 'Story submitted successfully', data: story });
    } catch (error) {
        res.status(500).json({ Status: 'Error', message: error.message });
    }
});

// DELETE story
router.delete('/', async (req, res) => {
    try {
        const story = await storyServices.deleteStory(req.query.id);
        if (!story) return res.status(404).json({ Status: 'Error', message: 'Story not found' });
        res.status(200).json({ Status: 'OK', message: 'Story deleted successfully' });
    } catch (error) {
        res.status(500).json({ Status: 'Error', message: error.message });
    }
});

module.exports = router;
