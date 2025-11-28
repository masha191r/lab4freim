const express = require('express');
const router = express.Router();
const Group = require('../models/group');

// GET /api/groups — список
router.get('/', async (req, res) => {
  try {
    const list = await Group.find().sort({ name: 1 });
    res.json(list);
  } catch (e) { res.status(500).json({ error: e.message }); }
});

// POST /api/groups — створити
router.post('/', async (req, res) => {
  try {
    const g = await Group.create(req.body);
    res.status(201).json(g);
  } catch (e) { res.status(400).json({ error: e.message }); }
});

// PUT /api/groups/:id — оновити
router.put('/:id', async (req, res) => {
  try {
    const g = await Group.findByIdAndUpdate(req.params.id, req.body, { new: true, runValidators: true });
    if (!g) return res.status(404).json({ error: 'Not found' });
    res.json(g);
  } catch (e) { res.status(400).json({ error: e.message }); }
});

// DELETE /api/groups/:id — видалити
router.delete('/:id', async (req, res) => {
  try {
    const g = await Group.findByIdAndDelete(req.params.id);
    if (!g) return res.status(404).json({ error: 'Not found' });
    res.json({ message: 'Successfully deleted' });
  } catch (e) { res.status(400).json({ error: e.message }); }
});

module.exports = router;
