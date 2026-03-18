const History = require("../models/History");

exports.getHistory = async (req, res) => {
    const history = await History.find().sort({ createdAt: -1 });
    res.status(200).json(history);
};