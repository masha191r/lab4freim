const mongoose = require('mongoose');

// описуємо структуру (схему) таблиці "students"
const studentSchema = new mongoose.Schema(
  {
    name: { type: String, required: true, trim: true },       // ім'я
    surname: { type: String, required: true, trim: true },    // прізвище
    birthDate: { type: Date, required: true },                // дата народження
    groupNumber: { type: String, required: true, trim: true } // номер групи
  },
  { timestamps: true } // автоматично додає createdAt та updatedAt
);

// експортуємо модель, щоб можна було використовувати у коді
module.exports = mongoose.model('Student', studentSchema);
