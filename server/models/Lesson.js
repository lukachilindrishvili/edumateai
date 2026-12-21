import mongoose from 'mongoose';

const lessonSchema = new mongoose.Schema(
  {
    user: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'User',
      required: true,
      index: true,
    },
    title: {
      type: String,
      required: [true, 'გაკვეთილის სათაური აუცილებელია'],
      trim: true,
      minlength: [3, 'სათაური უნდა შეიცავდეს მინიმუმ 3 სიმბოლოს'],
      maxlength: [120, 'სათაური არ უნდა აღემატებოდეს 120 სიმბოლოს'],
    },
    subject: {
      type: String,
      required: [true, 'საგანი აუცილებელია'],
      trim: true,
    },
    grade: {
      type: String,
      required: [true, 'კლასი ან დონე აუცილებელია'],
      trim: true,
    },
    difficulty: {
      type: String,
      enum: ['დამწყები', 'საშუალო', 'რთული'],
      default: 'საშუალო',
    },
    status: {
      type: String,
      enum: ['დაგეგმილი', 'მიმდინარე', 'დასრულებული'],
      default: 'დაგეგმილი',
    },
    content: {
      type: String,
      required: [true, 'გაკვეთილის შინაარსი აუცილებელია'],
      trim: true,
      maxlength: [12000, 'შინაარსი არ უნდა აღემატებოდეს 12000 სიმბოლოს'],
    },
    aiGenerated: {
      type: Boolean,
      default: false,
    },
  },
  { timestamps: true }
);

const Lesson = mongoose.model('Lesson', lessonSchema);
export default Lesson;
