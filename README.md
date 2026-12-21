# EduMate AI — საგანმანათლებლო პლატფორმა და სასკოლო საგნების AI ასისტენტი

**თიბისის ტექსკოლა x ჯეოლაბი — Full Stack დეველოპმენტი ხელოვნური ინტელექტის დახმარებით (ფინალური პროექტი)**

## პროექტის მიზანი

**EduMate AI** არის სრულფასოვანი Full Stack საგანმანათლებლო ვებაპლიკაცია მასწავლებლებისთვის, რეპეტიტორებისთვის და მოსწავლეებისთვის. პლატფორმა აერთიანებს:
- **სასწავლო მასალებისა და გაკვეთილების მართვას (CRUD)** — მომხმარებელს შეუძლია შექმნას, დაარედაქტიროს, გაფილტროს და წაშალოს სასწავლო გეგმები და კონსპექტები საგნებისა და კლასების მიხედვით.
- **Google Gemini AI ასისტენტს** — სასკოლო საგნების დამხმარე AI, რომელიც აგენერირებს თემის მარტივ ახსნას, 5-კითხვიან ტესტს პასუხებით, 45-წუთიან გაკვეთილის გეგმას ან მოკლე კონსპექტს და საშუალებას გაძლევთ ერთი დაწკაპუნებით შეინახოთ შედეგი თქვენს გაკვეთილებში.

---

## გამოყენებული ტექნოლოგიები

- **Front-End:** React 19 (Vite), React Router DOM, Tailwind CSS v4, Axios, Lucide React
- **Back-End:** Node.js, Express.js, Helmet, CORS, express-validator
- **მონაცემთა ბაზა:** MongoDB, Mongoose
- **ავტორიზაცია და უსაფრთხოება:** bcryptjs (პაროლების ჰეშირება), JSON Web Tokens (JWT), Protected Routes
- **ხელოვნური ინტელექტი:** Google Gemini API (`@google/genai`, მოდელი `gemini-3.5-flash-lite`) — გამოიძახება მხოლოდ Back-End-იდან

---

## ფაილური სტრუქტურა

```text
edumate-ai/
├── client/                  # React + Vite + Tailwind CSS Front-End
│   ├── src/
│   │   ├── components/      # ხელახლა გამოყენებადი კომპონენტები (Navbar, Footer, LessonCard, LessonModal, ProtectedRoute, UI States)
│   │   ├── context/         # AuthContext (JWT მდგომარეობის მართვა)
│   │   ├── pages/           # Home, Login, Register, Dashboard, AiAssistant
│   │   └── services/        # Axios API კლიენტი
│   └── .env.example
├── server/                  # Node.js + Express + MongoDB Back-End
│   ├── config/              # MongoDB კავშირი (db.js)
│   ├── controllers/         # authController, lessonController, aiController
│   ├── middleware/          # authMiddleware, errorMiddleware, validateMiddleware
│   ├── models/              # User.js, Lesson.js
│   ├── routes/              # authRoutes, lessonRoutes, aiRoutes
│   ├── server.js
│   └── .env.example
├── .gitignore
└── README.md
```

---

## ინსტალაცია და გაშვება

### 1. რეპოზიტორის კლონირება
```bash
git clone <repository-url>
cd edumate-ai
```

### 2. Back-End-ის გამართვა
```bash
cd server
npm install
cp .env.example .env
```
შეავსეთ `server/.env` ფაილი თქვენი მნიშვნელობებით და გაუშვით სერვერი:
```bash
npm run dev
```

### 3. Front-End-ის გამართვა
ახალ ტერმინალში:
```bash
cd client
npm install
cp .env.example .env
npm run dev
```
აპლიკაცია გაიხსნება მისამართზე: `http://localhost:5173`

---

## საჭირო `.env` ცვლადები

### `server/.env`
- `PORT` — სერვერის პორტი (მაგ. `5000`)
- `NODE_ENV` — გარემოს რეჟიმი (`development` ან `production`)
- `MONGODB_URI` — MongoDB მონაცემთა ბაზის კავშირის სტრიქონი
- `JWT_SECRET` — საიდუმლო გასაღები JWT ტოკენების ხელმოწერისთვის
- `JWT_EXPIRES_IN` — ტოკენის მოქმედების ვადა (მაგ. `7d`)
- `GEMINI_API_KEY` — Google Gemini API გასაღები
- `GEMINI_MODEL` — Gemini მოდელის სახელი (მაგ. `gemini-3.5-flash-lite`)
- `CLIENT_URL` — Front-End-ის URL CORS-ისთვის (მაგ. `http://localhost:5173`)

### `client/.env`
- `VITE_API_URL` — Back-End API-ის მისამართი (მაგ. `http://localhost:5000/api`)

---

## მონაცემთა ბაზის სქემა (MongoDB / Mongoose)

### `User`
| ველი | ტიპი | აღწერა |
|---|---|---|
| `name` | String | მომხმარებლის სახელი (2–60 სიმბოლო) |
| `email` | String | უნიკალური ელ-ფოსტა |
| `password` | String | bcrypt-ით ჰეშირებული პაროლი |
| `role` | String | `student`, `teacher`, ან `tutor` |
| `createdAt` / `updatedAt` | Date | ავტომატური დროის ნიშნულები |

### `Lesson`
| ველი | ტიპი | აღწერა |
|---|---|---|
| `user` | ObjectId | მფლობელი მომხმარებლის ID (`User` რეფერენსი) |
| `title` | String | გაკვეთილის სათაური |
| `subject` | String | სასკოლო საგანი (მათემატიკა, ფიზიკა და ა.შ.) |
| `grade` | String | კლასი ან დონე |
| `difficulty` | String | `დამწყები`, `საშუალო`, `რთული` |
| `status` | String | `დაგეგმილი`, `მიმდინარე`, `დასრულებული` |
| `content` | String | გაკვეთილის შინაარსი / კონსპექტი |
| `aiGenerated` | Boolean | არის თუ არა AI-ის მიერ გენერირებული |

---

## ძირითადი API Endpoints

### ავტორიზაცია (`/api/auth`)
- `POST /api/auth/register` — ახალი მომხმარებლის რეგისტრაცია
- `POST /api/auth/login` — ავტორიზაცია და JWT ტოკენის მიღება
- `GET /api/auth/me` — მიმდინარე მომხმარებლის პროფილი (Protected)

### გაკვეთილები / CRUD (`/api/lessons`, Protected)
- `GET /api/lessons` — გაკვეთილების სია (ფილტრებით: `?subject=...&status=...&search=...`)
- `GET /api/lessons/:id` — კონკრეტული გაკვეთილის ნახვა
- `POST /api/lessons` — ახალი გაკვეთილის შექმნა
- `PUT /api/lessons/:id` — გაკვეთილის რედაქტირება
- `DELETE /api/lessons/:id` — გაკვეთილის წაშლა

### AI ასისტენტი (`/api/ai`, Protected)
- `POST /api/ai/assist` — Google Gemini-ის დახმარებით თემის ახსნა, ტესტის, გაკვეთილის გეგმის ან კონსპექტის გენერირება

---

## API-ის ტესტირება (Postman / Thunder Client)
1. გაგზავნეთ `POST http://localhost:5000/api/auth/register` JSON ტანით (`name`, `email`, `password`, `role`).
2. პასუხში მიღებული `token` ჩასვით Authorization Header-ში: `Bearer <token>`.
3. შეამოწმეთ `POST /api/lessons`, `GET /api/lessons`, `PUT /api/lessons/:id`, `DELETE /api/lessons/:id` და `POST /api/ai/assist`.
