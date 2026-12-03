/*const mongoose = require("mongoose");

const todoSchema = new mongoose.Schema({
    title: { type: String, required: true },
    completed: { type: Boolean, default: false },
    userId: { type: mongoose.Schema.Types.ObjectId, ref: "User" }
});

module.exports = mongoose.model("Todo", todoSchema);*/


const mongoose = require("mongoose");

const todoSchema = new mongoose.Schema({

    title: {
        type: String,
        required: true,
        trim: true
    },

    completed: {
        type: Boolean,
        default: false
    },

    status: {
        type: String,
        enum: ["To do", "In progress", "Done"],
        default: "To do"
    },

    priority: {
        type: String,
        enum: ["Basse", "Moyenne", "Élevée"],
        default: "Moyenne"
    },

    category: {
        type: String,
        enum: ["Études", "Travail", "Personnel", "Projets", "Autres"],
        default: "Autres"
    },

    userId: {
        type: mongoose.Schema.Types.ObjectId,
        ref: "User"
    },

    dueDate: {
    type: Date,
    default: null
},

});

module.exports = mongoose.model("Todo", todoSchema);
