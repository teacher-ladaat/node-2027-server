import jwt from "jsonwebtoken";

/**
 * 
 * @param {import("express").Request} req 
 * @param {*} res 
 * @param {*} next 
 */
export const auth = (req, res, next) => {
    try {
        const { authorization } = req.headers;
        const [, token] = authorization.split(' ');

        const jwtSecret = process.env.JWT_SECRET || "a-string-secret-at-least-256-bits-long";

        // אם הטוקן חוקי, מחזיר לכאן את נתוני ההרשאה
        // אם לא - זורק שגיאה
        const userPayload = jwt.verify(token, jwtSecret);

        // העברת נתונים בין מידלווארים ע"י הוספת תכונה לאוביקט הבקשה
        req.user = userPayload;
        next();

        // כך ילך למידלוואר של השגיאות
        // next(userPayload);
    } catch (error) {
        next({ status: 401, msg: `invalid token`, type: 'auth' });
    }
};

// פונקצית מידלוואר שבודקת האם מנהל או הרשאה אחרת
// middleware creator