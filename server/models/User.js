import mongoose from 'mongoose';
import bcrypt from 'bcryptjs';

const userSchema = new mongoose.Schema(
  {
    name: {
      type: String,
      required: [true, 'სახელი აუცილებელია'],
      trim: true,
      minlength: [2, 'სახელი უნდა შეიცავდეს მინიმუმ 2 სიმბოლოს'],
      maxlength: [60, 'სახელი არ უნდა აღემატებოდეს 60 სიმბოლოს'],
    },
    email: {
      type: String,
      required: [true, 'ელ-ფოსტა აუცილებელია'],
      unique: true,
      lowercase: true,
      trim: true,
      match: [/^\S+@\S+\.\S+$/, 'გთხოვთ შეიყვანოთ ვალიდური ელ-ფოსტა'],
    },
    password: {
      type: String,
      required: [true, 'პაროლი აუცილებელია'],
      minlength: [6, 'პაროლი უნდა შეიცავდეს მინიმუმ 6 სიმბოლოს'],
      select: false,
    },
    role: {
      type: String,
      enum: ['student', 'teacher', 'tutor', 'admin'],
      default: 'student',
    },
  },
  { timestamps: true }
);

userSchema.pre('save', async function () {
  if (!this.isModified('password')) return;
  const salt = await bcrypt.genSalt(10);
  this.password = await bcrypt.hash(this.password, salt);
});

userSchema.methods.matchPassword = async function (enteredPassword) {
  return bcrypt.compare(enteredPassword, this.password);
};

const User = mongoose.model('User', userSchema);
export default User;
