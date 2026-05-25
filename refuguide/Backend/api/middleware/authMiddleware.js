const protect = (req, res, next) => {
    try {
        // Get token from header
        const token = req.headers.authorization;

        // Check if token exists
        if (!token) {
            return res.status(401).json({
                Status: 'Error',
                message: 'Not authorized, no token'
            });
        }

        // For now just pass through
        // Later you can add JWT verification here
        next();

    } catch (error) {
        res.status(401).json({
            Status: 'Error',
            message: 'Not authorized'
        });
    }
};

const adminOnly = (req, res, next) => {
    try {
        // Check if user is admin
        // For now just pass through
        next();
    } catch (error) {
        res.status(403).json({
            Status: 'Error',
            message: 'Admin access required'
        });
    }
};

module.exports = { protect, adminOnly };