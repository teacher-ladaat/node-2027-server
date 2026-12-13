import jwt from "jsonwebtoken";

// כאן ניצור את הפונקציה שיוצרת טוקן
// הפונקציה תקבל את הנתונים שקשורים להרשאה - קוד משתמש ותפקיד
// הפונקציה תחזיר טוקן/צמיד עם הנתונים
/**
 * Create JWT Token from userId & role
 * @param {{ _id: import("mongoose").ObjectId, role: 'user' | 'admin' | 'worker' }} user 
 * @returns {String} JWT token
 */
export const generateToken = ({ _id, role }) => {
    const payload = {
        userId: _id,
        role, // role: role
    };

    const jwtSecret = process.env.JWT_SECRET || "a-string-secret-at-least-256-bits-long";

    const token = jwt.sign(payload, jwtSecret);

    return token;
};