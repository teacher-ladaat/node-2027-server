import User from "../models/user.model.js";
import { generateToken } from "../utils/jwt.js";

export const getAllUsers = (req, res, next) => { };
export const getProfile = (req, res, next) => { };

// הרשמה - נחזיר טוקן
export const register = async (req, res, next) => {
    const u = new User(req.body);

    // save - שהצפינה את הסיסמא ורק אח"כ שמר בדטהבייס pre הלך אוטומטית לפונקצית
    await u.save();
    // u מכיל את הסיסמא המוצפנת

    const token = generateToken(u); // מחלץ את נתוני ההרשאה ויוצר מהם טוקן
    res.status(201).json({ userIcon: u.username[0] ,token });
};

// התחברות - נחזיר טוקן
export const login = async (req, res, next) => {
    // username=String, email=ddd@ddd, password=String
    // TODO: מניחים שיש או שם או אימייל

    // חפש משתמש עם שם/מייל שהתקבל
    const u = await User.findOne({
        $or: [
            { username: req.body.username },
            { email: req.body.email },
        ]
    });

    // שם/אימייל לא נמצאים בדטהבייס
    if (!u) {
        return next({ status: 404, msg: `invalid username/email/password`, type: 'resource-not-found' });
    }

    // בדיקה האם סיסמא לא תואמת
    if (!(await u.checkPassword1(req.body.password))) {
        return next({ status: 404, msg: `invalid username/email/password`, type: 'resource-not-found' });
    }

    const token = generateToken(u); // מחלץ את נתוני ההרשאה ויוצר מהם טוקן

    // מקובל להחזיר אוביקט במבנה זהה להרשמה
    return res.json({ userIcon: u.username[0] ,token });
};

export const updatePassword = (req, res, next) => { };