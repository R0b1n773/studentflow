# StudentFlow - Quick Start Guide

## Getting Started in 5 Minutes

### Step 1: Start the Application
```bash
cd /home/robin/coding
npm run dev
```

Open your browser to **http://localhost:3000** (or http://localhost:3001 if port 3000 is in use)

### Step 2: Navigate to Dashboard
Click "Get Started Free" on the homepage or go directly to **http://localhost:3000/dashboard**

### Step 3: Add Your First Class
1. Click the **Schedule** tab
2. Fill in:
   - Class Name: "Mathematics"
   - Day: "Monday"
   - Start Time: "09:00"
   - End Time: "10:00"
   - Room: "Room 101" (optional)
3. Click **"Add Class"**
4. Your class appears in the list below!

### Step 4: Take Your First Note
1. Click the **Notes** tab
2. Fill in:
   - Class Name: "Mathematics"
   - Notes: "Today we learned about quadratic equations. Key formula: ax² + bx + c = 0. Remember the discriminant: b² - 4ac determines if real roots exist."
3. Click **"Add Note & Summarize"**
4. Watch as the app automatically:
   - Creates a summary
   - Extracts key topics
   - Saves everything

### Step 5: View Your Dashboard
1. Click the **Dashboard** tab
2. See:
   - Total classes in your schedule
   - Number of notes you've taken
   - Total study time calculated
   - Today's classes listed
   - Recent notes previewed

## Key Features Explained

### 📅 Schedule Manager
- **Add Classes**: Create your weekly timetable
- **Flexible Format**: Works with any time format (24-hour or 12-hour)
- **Day-Based Organization**: Classes automatically grouped by day
- **Quick Delete**: Remove classes no longer needed

### 📝 Note Taker
- **Auto-Summarization**: 
  - Analyzes your notes
  - Identifies important sentences
  - Creates a summary (about 1/3 original length)
  - Archives full notes for reference

- **Keyword Extraction**:
  - Automatically finds important topics
  - Displays as colored tags
  - Great for quick review

- **Full Text Preservation**:
  - Original notes always saved
  - Expandable "View Full Notes" section
  - Access complete notes anytime

### 📊 Dashboard Analytics
- **Class Count**: Total classes in your schedule
- **Note Statistics**: How many notes you've taken
- **Study Time**: Automatic calculation based on class durations
- **Today's View**: Quick glance at today's schedule
- **Recent Notes**: Last 3 notes for quick access

## Tips & Tricks

### ✅ Best Practices
1. **Be Descriptive** with class names for easy searching
2. **Use Consistent Times** for weekly patterns
3. **Take Detailed Notes** for better summaries
4. **Add Room Numbers** for easy class location reference
5. **Review Summaries** regularly for studying

### 💡 How Summarization Works
The AI summarizer:
1. Breaks your notes into sentences
2. Scores each sentence by keyword importance
3. Selects the best sentences for the summary
4. Preserves original notes for reference

Example:
- Original: "Today we studied photosynthesis. Plants use sunlight, water, and carbon dioxide to create glucose and oxygen. The light reactions happen in the thylakoid. The Calvin cycle happens in the stroma. Without photosynthesis, life on Earth wouldn't exist."
- Summary: "Today we studied photosynthesis. Plants use sunlight, water, and carbon dioxide to create glucose and oxygen. Without photosynthesis, life on Earth wouldn't exist."

### 🎯 Workflow Examples

**Example 1: Daily Study Routine**
```
Morning:
- Open Dashboard
- See today's classes
- Review recent notes

During Class:
- Switch to Notes tab
- Take detailed notes
- App auto-summarizes

After Class:
- View summary and key topics
- Archive important topics
- Move to next class
```

**Example 2: Weekly Planning**
```
Sunday:
- Add all classes for the week
- Set times and locations

Mon-Fri:
- Take notes during each class
- Review summaries for studying

Next Sunday:
- Update for next week's schedule
```

## Troubleshooting

### App Not Starting?
```bash
# Kill existing process
npm run dev

# If port 3000 is in use, it will use 3001
```

### Notes Not Saving?
- Check browser console (F12) for errors
- Refresh the page (Ctrl+R)
- Ensure JavaScript is enabled

### Schedule Not Showing?
- Make sure day is selected (Monday-Friday)
- Check that class name is filled in
- Verify form validation passes

## API Endpoints (For Developers)

### Test Schedules
```bash
# GET all schedules
curl http://localhost:3000/api/schedules

# POST new schedule
curl -X POST http://localhost:3000/api/schedules \
  -H "Content-Type: application/json" \
  -d '{"name":"Physics","day":"Tuesday","startTime":"14:00","endTime":"15:00"}'
```

### Test Notes
```bash
# GET all notes
curl http://localhost:3000/api/notes

# POST new note (auto-summarizes)
curl -X POST http://localhost:3000/api/notes \
  -H "Content-Type: application/json" \
  -d '{"className":"Physics","originalText":"Newtons first law..."}'
```

## Next Steps

After exploring StudentFlow:
1. **Add Full Schedule** - Add all your weekly classes
2. **Take Sample Notes** - Try different class notes
3. **Review Analytics** - Check your dashboard statistics
4. **Customize** - Adjust colors/styles to match your preferences
5. **Share Feedback** - Let us know what features you'd like!

## Support

### Getting Help
- Check the README.md file for detailed documentation
- Review component comments in the source code
- Check browser console (F12) for error messages

### Found a Bug?
1. Note down what happened
2. Note the steps to reproduce
3. Check if it happens consistently
4. Share details for faster debugging

---

**Ready to boost your productivity?** Start adding your schedule now! 🚀📚
