# StudentFlow - Time Management & Smart Notes for Students

A modern, full-stack web application designed to help students manage their school schedules and take intelligent, AI-powered summarized notes.

## ✨ Features

### Schedule Management
- **Add Classes**: Easily create your school schedule with class names, times, and locations
- **Organize by Day**: View your classes organized by day of the week
- **Quick Edit**: Add or delete classes as needed
- **Today's Overview**: See today's classes at a glance on the dashboard

### Smart Notes Taking
- **Intelligent Summarization**: Automatically generates concise summaries from your notes using advanced algorithms
- **Keyword Extraction**: Automatically identifies and highlights key topics from your notes
- **Full Note Access**: Keep both full notes and summaries for reference
- **Easy Organization**: Notes are organized by class and date with expandable details

### Dashboard
- **Quick Overview**: See today's classes at a glance
- **Study Statistics**: Track total classes, notes taken, and study time
- **Study Time Calculator**: Automatically calculates total study time based on your schedule
- **Fast Access**: Quick links to your schedule and notes from the dashboard

## 🚀 Quick Start

### Prerequisites
- Node.js 20.x or higher
- npm 10.x or higher

### Installation

```bash
# Navigate to the project directory
cd /home/robin/coding

# Install dependencies (if not already installed)
npm install

# Start development server
npm run dev
```

The application will be available at `http://localhost:3000`

## 📁 Project Structure

```
src/
├── app/
│   ├── layout.tsx                    # Root layout wrapper
│   ├── page.tsx                      # Landing page with features
│   ├── globals.css                   # Global styles
│   ├── dashboard/
│   │   └── page.tsx                  # Main dashboard with tabs
│   └── api/
│       ├── schedules/
│       │   ├── route.ts              # GET schedules, POST new schedule
│       │   └── [id]/route.ts         # DELETE, PATCH individual schedule
│       └── notes/
│           ├── route.ts              # GET notes, POST new note
│           └── [id]/route.ts         # DELETE, PATCH individual note
├── components/
│   ├── ScheduleManager.tsx           # Schedule management component
│   └── NotesTaker.tsx                # Notes taking component
├── lib/
│   ├── summarizer.ts                 # AI note summarization logic
│   └── storage.ts                    # Data storage utilities
└── styles/                           # Additional CSS files
```

## 🛠️ Available Commands

- `npm run dev` - Start development server with hot reload (runs on http://localhost:3000)
- `npm run build` - Create optimized production build
- `npm run start` - Start production server
- `npm run lint` - Run ESLint code quality checks

## 🏗️ Tech Stack

- **Framework**: Next.js 15+ (React 18)
- **Language**: TypeScript with strict mode
- **Styling**: Tailwind CSS
- **API**: Next.js App Router API routes
- **State Management**: React Hooks (useState, useEffect)
- **Data Persistence**: In-memory storage with API endpoints

## 📖 How to Use

### Home Page (`/`)
1. Open http://localhost:3000 in your browser
2. View the feature overview and benefits
3. Click "Get Started Free" or navigate to Dashboard

### Dashboard (`/dashboard`)
The main application interface with three tabs:

#### Dashboard Tab
- View statistics: Total classes, notes taken, study time
- See today's classes organized by time
- View your 3 most recent notes
- Quick access to full notes and schedule

#### Schedule Tab
- **Add a Class**:
  1. Enter class name (e.g., "Mathematics")
  2. Select the day (Monday-Friday)
  3. Set start and end times
  4. Add classroom/location (optional)
  5. Click "Add Class"

- **View Schedule**: All your classes appear in a list below the form
- **Delete a Class**: Click the "Delete" button on any class card

#### Notes Tab
- **Take Notes**:
  1. Enter the class name
  2. Write your notes in the text area
  3. Click "Add Note & Summarize"
  4. System automatically creates a summary and extracts key topics

- **View Notes**: 
  - Summary section shows the AI-generated concise version
  - Key Topics section displays automatically extracted important terms
  - Expand "View Full Notes" to see your complete original notes
  - Delete old notes when no longer needed

## 🤖 Smart Summarization

The application uses an intelligent algorithm to:
1. **Extract Sentences**: Breaks your notes into meaningful sentences
2. **Score Sentences**: Rates sentences based on keyword frequency and position
3. **Select Top Sentences**: Chooses the most important sentences for the summary
4. **Extract Keywords**: Identifies the most frequently used important terms

This creates summaries that are about 1/3 the length of your original notes while retaining key information.

## 💾 Data Persistence

- Notes and schedules are stored using Next.js API routes
- Data maintains across page refreshes during your session
- In-memory storage is perfect for daily use and rapid development

## 🔮 Future Enhancements

- Backend database (MongoDB) for permanent data storage
- User authentication and accounts
- Cloud synchronization across devices
- Mobile responsive improvements
- Advanced AI summarization using external APIs
- Calendar view for schedules
- Study analytics and recommendations
- Reminder notifications
- Collaborative note-taking

## 📝 Example Workflow

1. **Monday Morning**: 
   - Add your week's classes to the schedule
   - Set times and locations for each class

2. **During Class**:
   - Take notes in the Notes tab
   - Review auto-generated summaries for quick reference

3. **After Class**:
   - Notes and summaries are automatically saved
   - View key topics extracted from your notes
   - Dashboard shows updated statistics

4. **Study Time**:
   - Check Dashboard for today's classes
   - Review summaries and key topics
   - Plan your study sessions based on your schedule

## 🎨 Customization

### Colors & Styling
All styling uses Tailwind CSS. Modify colors in:
- `tailwind.config.ts` - Configure custom colors
- `src/app/globals.css` - Global styles
- Component className attributes - Individual component styling

### Adding New Features
1. Create new components in `src/components/`
2. Create new pages in `src/app/[page]/page.tsx`
3. Add API routes in `src/app/api/[route]/route.ts`

## 🔧 API Endpoints

### Schedules
- `GET /api/schedules` - Fetch all classes
- `POST /api/schedules` - Create new class
- `DELETE /api/schedules/[id]` - Delete a class
- `PATCH /api/schedules/[id]` - Update a class

### Notes
- `GET /api/notes` - Fetch all notes
- `POST /api/notes` - Create new note (auto-summarizes)
- `DELETE /api/notes/[id]` - Delete a note
- `PATCH /api/notes/[id]` - Update a note

## 📄 License

This project is open source and available under the MIT License.

## 🤝 Contributing

Contributions are welcome! Feel free to submit a Pull Request.

---

Made with ❤️ for students everywhere

**Happy studying with StudentFlow!** 📚✨

