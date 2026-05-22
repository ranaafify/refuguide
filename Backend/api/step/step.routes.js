const express = require('express');
const router = express.Router();
const stepServices = require('./step.services');

// ─── GET ALL STEPS ────────────────────────────────────────────────────────────
// URL: GET http://localhost:5000/api/step
router.get('/', async (req, res) => {
    try {
        const steps = await stepServices.getAllSteps();
        res.status(200).json({
            Status: 'OK',
            count: steps.length,
            data: steps
        });
    } catch (error) {
        res.status(500).json({ Status: 'Error', message: error.message });
    }
});

// ─── GET STEP BY ID ───────────────────────────────────────────────────────────
// URL: GET http://localhost:5000/api/step/find?id=123
router.get('/find', async (req, res) => {
    try {
        const step = await stepServices.getStepById(req.query.id);
        if (!step) {
            return res.status(404).json({
                Status: 'Error',
                message: 'Step not found'
            });
        }
        res.status(200).json({ Status: 'OK', data: step });
    } catch (error) {
        res.status(500).json({ Status: 'Error', message: error.message });
    }
});

// ─── GET STEPS BY PROCEDURE ───────────────────────────────────────────────────
// URL: GET http://localhost:5000/api/step/procedure?id=123
router.get('/procedure', async (req, res) => {
    try {
        const steps = await stepServices.getStepsByProcedure(req.query.id);
        res.status(200).json({
            Status: 'OK',
            count: steps.length,
            data: steps
        });
    } catch (error) {
        res.status(500).json({ Status: 'Error', message: error.message });
    }
});

// ─── GET MANDATORY STEPS ──────────────────────────────────────────────────────
// URL: GET http://localhost:5000/api/step/mandatory?id=123
router.get('/mandatory', async (req, res) => {
    try {
        const steps = await stepServices.getMandatorySteps(req.query.id);
        res.status(200).json({
            Status: 'OK',
            count: steps.length,
            data: steps
        });
    } catch (error) {
        res.status(500).json({ Status: 'Error', message: error.message });
    }
});

// ─── GET OPTIONAL STEPS ───────────────────────────────────────────────────────
// URL: GET http://localhost:5000/api/step/optional?id=123
router.get('/optional', async (req, res) => {
    try {
        const steps = await stepServices.getOptionalSteps(req.query.id);
        res.status(200).json({
            Status: 'OK',
            count: steps.length,
            data: steps
        });
    } catch (error) {
        res.status(500).json({ Status: 'Error', message: error.message });
    }
});

// ─── GET STEP BY NUMBER ───────────────────────────────────────────────────────
// URL: GET http://localhost:5000/api/step/number?procedure_id=123&number=1
router.get('/number', async (req, res) => {
    try {
        const step = await stepServices.getStepByNumber(
            req.query.procedure_id,
            req.query.number
        );
        if (!step) {
            return res.status(404).json({
                Status: 'Error',
                message: 'Step not found'
            });
        }
        res.status(200).json({ Status: 'OK', data: step });
    } catch (error) {
        res.status(500).json({ Status: 'Error', message: error.message });
    }
});

// ─── COUNT STEPS BY PROCEDURE ─────────────────────────────────────────────────
// URL: GET http://localhost:5000/api/step/count?id=123
router.get('/count', async (req, res) => {
    try {
        const count = await stepServices.countStepsByProcedure(req.query.id);
        res.status(200).json({
            Status: 'OK',
            procedure_id: req.query.id,
            total_steps: count
        });
    } catch (error) {
        res.status(500).json({ Status: 'Error', message: error.message });
    }
});

// ─── CREATE NEW STEP ──────────────────────────────────────────────────────────
// URL: POST http://localhost:5000/api/step
router.post('/', async (req, res) => {
    try {
        const {
            procedure_id,
            StepNumber,
            StepTitle,
            StepDescription,
            IsMandatory
        } = req.body;

        // Check required fields
        if (!procedure_id || !StepNumber || !StepTitle || !StepDescription) {
            return res.status(400).json({
                Status: 'Error',
                message: 'procedure_id, StepNumber, StepTitle and StepDescription are required'
            });
        }

        // Check if step number already exists for this procedure
        const exists = await stepServices.getStepByNumber(procedure_id, StepNumber);
        if (exists) {
            return res.status(400).json({
                Status: 'Error',
                message: `Step number ${StepNumber} already exists for this procedure`
            });
        }

        const step = await stepServices.createStep({
            procedure_id,
            StepNumber,
            StepTitle,
            StepDescription,
            IsMandatory: IsMandatory !== undefined ? IsMandatory : true
        });

        res.status(201).json({
            Status: 'OK',
            message: 'Step created successfully',
            data: step
        });
    } catch (error) {
        res.status(500).json({ Status: 'Error', message: error.message });
    }
});

// ─── UPDATE STEP ──────────────────────────────────────────────────────────────
// URL: PUT http://localhost:5000/api/step/:id
router.put('/:id', async (req, res) => {
    try {
        const step = await stepServices.updateStep(
            req.params.id,
            req.body
        );
        if (!step) {
            return res.status(404).json({
                Status: 'Error',
                message: 'Step not found'
            });
        }
        res.status(200).json({
            Status: 'OK',
            message: 'Step updated successfully',
            data: step
        });
    } catch (error) {
        res.status(500).json({ Status: 'Error', message: error.message });
    }
});

// ─── DELETE STEP ──────────────────────────────────────────────────────────────
// URL: DELETE http://localhost:5000/api/step?id=123
router.delete('/', async (req, res) => {
    try {
        const step = await stepServices.deleteStep(req.query.id);
        if (!step) {
            return res.status(404).json({
                Status: 'Error',
                message: 'Step not found'
            });
        }
        res.status(200).json({
            Status: 'OK',
            message: 'Step deleted successfully'
        });
    } catch (error) {
        res.status(500).json({ Status: 'Error', message: error.message });
    }
});

// ─── DELETE ALL STEPS BY PROCEDURE ───────────────────────────────────────────
// URL: DELETE http://localhost:5000/api/step/all?id=123
router.delete('/all', async (req, res) => {
    try {
        await stepServices.deleteAllByProcedure(req.query.id);
        res.status(200).json({
            Status: 'OK',
            message: 'All steps deleted for this procedure'
        });
    } catch (error) {
        res.status(500).json({ Status: 'Error', message: error.message });
    }
});

module.exports = router;