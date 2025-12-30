module.exports = (req, res, next) => {
    const { name, email, password, tel } = req.body;

    if (!name || !email || !password || !tel) {
        return res.status(400).json({
            message: 'All fields are required'
        });
    }

    next();
};
