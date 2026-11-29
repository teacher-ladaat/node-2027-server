import { model, Schema } from "mongoose";
import bcrypt from "bcrypt";

const userSchema = new Schema({
    username: { type: String, unique: true },
    email:  { type: String, unique: true },
    password: String,
    address: {
        num: Number,
        street: String,
        city: String
    }
});

// save, findByIdAndUpdate, updateOne, ...
userSchema.pre(['save', /update/i], async function () {
    // this ולא חץ בגלל שהיא מתייחסת ל function חייבת להיות
    // this - המשתמש שנשמר עכשיו בדטהבייס

    // TODO: לבדוק אם הסיסמא שונתה
    const salt = await bcrypt.genSalt(+process.env.BCRYPT_ROUNDS);
    console.log(salt);

    this.password = await bcrypt.hash(this.password, salt);

    // this בסיום הפונקציה ממשיך לשמירה בדטהבייס
});

// פונקציה להשוואת סיסמא רגילה לסיסמא מוצפנת מהדטהבייס

// פונקציה סטטית
// userSchema.statics

// מתודה - פונקציה ששייכת לאוביקט
// userSchema.methods
userSchema.methods.checkPassword1 = async function (currentPassword) {
    // this המשתמש שמצאנו אותו בדטהבייס    
    return await bcrypt.compare(currentPassword, this.password);
};

const User = model('User', userSchema);

export default User;