const { getWeather } = require("../services/weatherService");
const History = require("../models/History");

exports.getWeatherData = async (req, res, next) => {
    try {
        const { city } = req.query;

        if (!city) {
            return res.status(400).json({ message: "City is required" });
        }

        const data = await getWeather(city);

        // Save history
        await History.create({ city });

        // Keep only last 5
        const all = await History.find().sort({ createdAt: -1 });

        if (all.length > 5) {
            const remove = all.slice(5);
            await History.deleteMany({
                _id: { $in: remove.map(item => item._id) }
            });
        }

        res.status(200).json({
            city: data.name,
            temp: data.main.temp,
            condition: data.weather[0].main,
            humidity: data.main.humidity,
            wind: data.wind.speed,
            icon: data.weather[0].icon,
            time: new Date()
        });

    } catch (error) {
        if (error.response) {
            return res.status(404).json({ message: "City not found" });
        }
        next(error);
    }
};