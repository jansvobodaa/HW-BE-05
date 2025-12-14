const mongoose = require('mongoose');
const uuid = require('uuid');
const uuidv4 = uuid.v4; 

const itemSchema = new mongoose.Schema({
    id: { type: String, required: true, default: () => uuidv4() },
    name: { type: String, required: true },
    bought: { type: Boolean, default: false }
});

const shoppingListSchema = new mongoose.Schema({
    awid: { type: String, required: true, default: 'app001' },
    id: { type: String, required: true, unique: true },
    name: { type: String, required: true },
    state: { type: String, required: true, default: 'active', enum: ['active', 'archived', 'deleted'] },
    ownerUuIdentity: { type: String, required: true },
    members: [{ type: String }],
    items: [itemSchema]
}, { timestamps: true });

module.exports = mongoose.model('ShoppingList', shoppingListSchema);
