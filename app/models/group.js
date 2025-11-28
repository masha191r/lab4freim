const mongoose = require('mongoose');

// створюємо схему (опис таблиці "groups")
const groupSchema = new mongoose.Schema(
  {
    name: { type: String, required: true, unique: true, trim: true } // назва групи
  },
  { timestamps: true }
);

// експортуємо модель, щоб її можна було використовувати в інших файлах
module.exports = mongoose.model('Group', groupSchema);
