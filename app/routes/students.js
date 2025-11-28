const express = require('express');
const router = express.Router();
const Student = require('../models/student');

// GET /api/students — список
router.get('/', async (req, res) => {
  try {
    const list = await Student.find().sort({ createdAt: -1 });
    res.json(list);
  } catch (e) { res.status(500).json({ error: e.message }); }
});

// POST /api/students — створити
router.post('/', async (req, res) => {
  try {
    const s = await Student.create(req.body);
    res.status(201).json(s);
  } catch (e) { res.status(400).json({ error: e.message }); }
});

// PUT /api/students/:id — оновити
router.put('/:id', async (req, res) => {
  try {
    const s = await Student.findByIdAndUpdate(req.params.id, req.body, { new: true, runValidators: true });
    if (!s) return res.status(404).json({ error: 'Not found' });
    res.json(s);
  } catch (e) { res.status(400).json({ error: e.message }); }
});

// DELETE /api/students/:id — видалити
router.delete('/:id', async (req, res) => {
  try {
    const s = await Student.findByIdAndDelete(req.params.id);
    if (!s) return res.status(404).json({ error: 'Not found' });
    res.json({ message: 'Successfully deleted' });
  } catch (e) { res.status(400).json({ error: e.message }); }
});

module.exports = router;
