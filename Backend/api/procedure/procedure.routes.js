const express = require("express");
const router = express.Router();
const procedureServices = require('./procedure.services');
const { protect, adminOnly } = require("../middleware/authMiddleware");

// ─── GET ALL PROCEDURES or GET BY ID ─────────────────────────────────────────
// @route   GET /api/procedure
// @route   GET /api/procedure?id=1
// @access  Public
router.get("/", async (req, res) => {
    try {
        const input_id = req.query.id;

        let procedures;
        if (input_id) {
            procedures = await Procedure.findById(input_id);
            if (!procedures) {
                return res.status(404).json({ Status: "Error", message: "Procedure not found" });
            }
        } else {
            procedures = await Procedure.find();
        }

        res.status(200).json({ Status: "OK", data: procedures });
    } catch (error) {
        res.status(500).json({ Status: "Error", message: error.message });
    }
});

// ─── GET PROCEDURES BY AGENCY ID ─────────────────────────────────────────────
// @route   GET /api/procedure/agency/:agency_id
// @access  Public
router.get("/agency/:agency_id", async (req, res) => {
    try {
        const procedures = await Procedure.find({ agency_id: req.params.agency_id });
        if (!procedures.length) {
            return res.status(404).json({ Status: "Error", message: "No procedures found for this agency" });
        }

        res.status(200).json({ Status: "OK", data: procedures });
    } catch (error) {
        res.status(500).json({ Status: "Error", message: error.message });
    }
});

// ─── INSERT NEW PROCEDURE ─────────────────────────────────────────────────────
// @route   POST /api/procedure
// @access  Private + Admin only
router.post("/", protect, adminOnly, async (req, res) => {
    try {
        const {
            agency_id,
            procedure_name,
            procedure_description,
            LastUpdated,
        } = req.body;

        // Check required fields
        if (!agency_id || !procedure_name || !procedure_description) {
            return res.status(400).json({
                Status: "Error",
                message: "Please provide agency_id, procedure_name and procedure_description",
            });
        }

        const procedure = await Procedure.create({
            agency_id,
            procedure_name,
            procedure_description,
            LastUpdated: LastUpdated || Date.now(),
        });

        res.status(201).json({
            Status: "OK",
            message: "Procedure created successfully",
            data: procedure,
        });
    } catch (error) {
        res.status(500).json({ Status: "Error", message: error.message });
    }
});

// ─── UPDATE PROCEDURE ─────────────────────────────────────────────────────────
// @route   PUT /api/procedure/:id
// @access  Private + Admin only
router.put("/:id", protect, adminOnly, async (req, res) => {
    try {
        const {
            agency_id,
            procedure_name,
            procedure_description,
            LastUpdated,
        } = req.body;

        const procedure = await Procedure.findById(req.params.id);
        if (!procedure) {
            return res.status(404).json({ Status: "Error", message: "Procedure not found" });
        }

        procedure.agency_id = agency_id || procedure.agency_id;
        procedure.procedure_name = procedure_name || procedure.procedure_name;
        procedure.procedure_description = procedure_description || procedure.procedure_description;
        procedure.LastUpdated = LastUpdated || Date.now();

        const updatedProcedure = await procedure.save();

        res.status(200).json({
            Status: "OK",
            message: "Procedure updated successfully",
            data: updatedProcedure,
        });
    } catch (error) {
        res.status(500).json({ Status: "Error", message: error.message });
    }
});

// ─── DELETE PROCEDURE ─────────────────────────────────────────────────────────
// @route   DELETE /api/procedure?id=1
// @access  Private + Admin only
router.delete("/", protect, adminOnly, async (req, res) => {
    try {
        const procedure = await Procedure.findByIdAndDelete(req.query.id);
        if (!procedure) {
            return res.status(404).json({ Status: "Error", message: "Procedure not found" });
        }

        res.status(200).json({ Status: "OK", message: "Procedure deleted successfully" });
    } catch (error) {
        res.status(500).json({ Status: "Error", message: error.message });
    }
});

// ─── SEARCH PROCEDURES ────────────────────────────────────────────────────────
// @route   GET /api/procedure/search?keyword=procedure_name&keyvalue=Legal&sort=asc
// @access  Public
router.get("/search", async (req, res) => {
    try {
        let { keyword, keyvalue, sort } = req.query;

        if (!keyword || !keyvalue) {
            return res.status(400).json({
                Status: "Error",
                message: "Please provide keyword and keyvalue",
            });
        }

        const query = { [keyword]: new RegExp(keyvalue, "i") };
        const sortOrder = sort === "desc" ? -1 : 1;

        const procedures = await Procedure.find(query).sort({ _id: sortOrder });

        res.status(200).json({ Status: "OK", data: procedures });
    } catch (error) {
        res.status(500).json({ Status: "Error", message: error.message });
    }
});

module.exports = router;
