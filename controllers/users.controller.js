import User from "../models/user.model.js";

export const getAllUsers = (req, res, next) => { };
export const getProfile = (req, res, next) => { };

export const register = async (req, res, next) => {
    const u = new User(req.body);

    // save - שהצפינה את הסיסמא ורק אח"כ שמר בדטהבייס pre הלך אוטומטית לפונקצית
    await u.save();

    // u מכיל את הסיסמא המוצפנת
    res.status(201).json(u);
};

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

    return res.json(u);
};

export const updatePassword = (req, res, next) => { };