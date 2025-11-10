# Timesheet Calendar & Time Range Update

## Overview
The visitor management system now includes professional timesheet-style calendar views (Microsoft/Google style) with time range selection for visitor registrations.

---

## New Features

### 1. **Time Range Selection in Registration Form**
When registering a visitor, you can now specify:
- **Visit Date**: Select the date of visit
- **From Time**: Start time of visit (HH:MM format)
- **To Time**: End time of visit (HH:MM format)

**Form Section:**
```
┌─────────────────────────────────────┐
│ Visit Time Range                    │
├─────────────────────────────────────┤
│ From Time: [09:00]  To Time: [10:30]│
└─────────────────────────────────────┘
```

### 2. **Professional Timesheet Calendar**

#### **Month View**
- Clean grid layout (7 columns for days of week)
- Day numbers with visitor count badges
- Visitor previews showing initials and names
- Hover effects with gradient backgrounds
- "+X more" indicator for days with multiple visitors

**Features:**
- ✅ Visual indicators for days with visitors
- ✅ Visitor avatars with initials
- ✅ Compact preview of visitor names
- ✅ Color-coded badges
- ✅ Smooth animations

#### **Week View**
- 7-day layout showing detailed visitor information
- Time range display (e.g., "09:00 - 10:30")
- Visitor name and company
- Today's date highlighted
- Scrollable visitor list per day

**Features:**
- ✅ Detailed time information
- ✅ Full visitor details
- ✅ Today indicator
- ✅ Scrollable content
- ✅ Professional styling

---

## UI Components

### View Selector
```
[📅 Month View] [📊 Week View]
```
- Toggle between month and week views
- Active state with orange gradient
- Smooth transitions

### Navigation
- Previous/Next buttons for month/week navigation
- Smooth animations
- Clear visual feedback

### Time Display
- Time badges showing visit duration
- Format: "HH:MM - HH:MM"
- "All Day" for visits without specific times
- Professional styling

---

## Design Elements

### Colors
- **Primary Orange**: #ff8c42
- **Light Orange**: #ffa500
- **Background**: #fff8f3
- **Text**: #333333
- **Borders**: #e9ecef

### Typography
- **Headers**: 1.4rem, 700 weight
- **Day Numbers**: 1rem, 700 weight
- **Time Badges**: 0.7rem, 700 weight
- **Visitor Names**: 0.8rem, 600 weight

### Spacing
- Grid gaps: 8-12px
- Padding: 10-24px
- Border radius: 8px

---

## Responsive Design

### Desktop (1200px+)
- Full 7-column week view
- Large day cells
- All details visible

### Tablet (768px - 1024px)
- 3-4 column week view
- Adjusted spacing
- Optimized for touch

### Mobile (<768px)
- 2-column week view
- Compact month view
- Single-column on very small screens
- Touch-friendly buttons

---

## Data Structure

### Visitor Object (Updated)
```javascript
{
  id: "unique-id",
  name: "John Doe",
  email: "john@example.com",
  phone: "+1-555-1234",
  company: "ABC Corp",
  purpose: "Meeting",
  date: "2024-11-15",
  timeFrom: "09:00",
  timeTo: "10:30"
}
```

---

## Calendar Features

### Month View
- **Grid Layout**: 7 columns (Sun-Sat)
- **Day Cells**: Show date, visitor count, visitor previews
- **Visitor Badges**: Circular badges with visitor count
- **Visitor Previews**: Initials + first name
- **Overflow**: "+X more" for additional visitors

### Week View
- **7 Day Layout**: Full week display
- **Day Headers**: Day name + date
- **Today Highlight**: Orange border and gradient
- **Visitor Items**: Time range + name + company
- **Scrollable**: Each day has scrollable visitor list
- **Time Badges**: Orange badges showing visit duration

---

## Professional Features

✅ **Microsoft/Google Style**
- Clean, minimal design
- Professional color scheme
- Smooth animations
- Intuitive layout

✅ **Time Management**
- Precise time tracking
- Visual time display
- Time range support
- All-day option

✅ **Visual Hierarchy**
- Clear day/week distinction
- Prominent today indicator
- Visitor count badges
- Time badges

✅ **Responsive**
- Works on all devices
- Touch-friendly
- Optimized layouts
- Flexible grid

✅ **Accessibility**
- Clear labels
- Good contrast
- Readable fonts
- Semantic HTML

---

## Usage Examples

### Registering a Visitor with Time Range
1. Fill in visitor details (name, email, phone, company, purpose)
2. Select visit date
3. Enter "From Time" (e.g., 09:00)
4. Enter "To Time" (e.g., 10:30)
5. Click "Register Visitor"

### Viewing Calendar
1. Navigate to Calendar tab
2. Choose view mode:
   - **Month View**: See all visitors for the month
   - **Week View**: See detailed time information
3. Use navigation arrows to change month/week
4. Hover over days to see visitor details

---

## Styling Details

### Month View Day Cell
```css
.timesheet-day {
  border: 2px solid #e9ecef;
  border-radius: 8px;
  background: white;
  min-height: 100px;
}

.timesheet-day.has-visitors {
  border-color: #ff8c42;
  background: linear-gradient(135deg, #fff8f3 0%, #ffe8d6 100%);
}
```

### Week View Day
```css
.week-day {
  border: 2px solid #e9ecef;
  border-radius: 8px;
  min-height: 300px;
}

.week-day.today {
  border-color: #ff8c42;
  box-shadow: 0 4px 12px rgba(255, 140, 66, 0.15);
}
```

### Time Badge
```css
.time-badge {
  background: #ff8c42;
  color: white;
  padding: 2px 6px;
  border-radius: 3px;
  font-size: 0.7rem;
  font-weight: 700;
}
```

---

## Animation Effects

- **View Transitions**: 300ms smooth fade
- **Hover Effects**: Border color + shadow change
- **Button Interactions**: Scale and color transitions
- **Navigation**: Smooth month/week changes

---

## Browser Support

✅ Chrome/Edge
✅ Firefox
✅ Safari
✅ Mobile browsers

---

## Files Modified/Created

### Modified
- `frontend/src/components/VisitorForm.js` - Added time fields
- `frontend/src/components/VisitorForm.css` - Added time range styling
- `frontend/src/components/Calendar.js` - Redesigned with timesheet views
- `frontend/src/components/Calendar.css` - Professional timesheet styling

### Created
- `frontend/src/components/Timesheet.css` - Alternative timesheet styles

---

## Next Steps

1. **Refresh Browser**: See the new time fields in registration form
2. **Register Visitors**: Add time ranges when registering
3. **View Calendar**: Switch between month and week views
4. **Check Times**: See time ranges displayed in week view

---

## Summary

The visitor management system now features:
- ✨ Professional timesheet-style calendar
- 📅 Month and week view options
- ⏰ Time range tracking for visits
- 🎨 Microsoft/Google-inspired design
- 📱 Fully responsive layout
- 🎯 Intuitive user interface

Perfect for tracking visitor arrival and departure times! 🚀
