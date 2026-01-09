const express = require('express');
const {
    getNotes,
    createNote,
    updateNote,
    deleteNote,
    getTrashNotes,
    restoreNote,
    permanentDeleteNote,
    unlockNote,
    forgotPIN,
    resetPIN
} = require('../controllers/noteController');
const { protect } = require('../middleware/authMiddleware');

const router = express.Router();

router.route('/').get(protect, getNotes).post(protect, createNote);
router.get('/trash', protect, getTrashNotes);
router.put('/restore/:id', protect, restoreNote);
router.delete('/permanent/:id', protect, permanentDeleteNote);
router.post('/unlock/:id', protect, unlockNote);
router.post('/forgot-pin/:id', protect, forgotPIN);
router.put('/reset-pin/:token', resetPIN);
router.route('/:id').put(protect, updateNote).delete(protect, deleteNote);


module.exports = router;
