# Admin Mode - Portfolio Management Guide

## 🔐 Authentication

### Login Credentials

- **Password:** `admin`
- **Access:** Full CRUD control over Projects and Skills

### How to Login

1. Open the portfolio website
2. Enter password: `admin`
3. Click "Login"
4. You'll be redirected to the portfolio with admin controls enabled

---

## ✨ Admin Features

### 1. **Navbar**

- **Logout Button** (Red button with LogOut icon)
  - Visible in desktop and mobile menu
  - Returns you to login screen

### 2. **Skills Section**

#### Add New Skill Category

- **Form Location:** Top of Skills Section (Green box)
- **Fields:**
  - Category Name (e.g., "AI & Data")
  - Icon Selection (Brain, CPU, Globe, Database, Code)
  - Skills (comma-separated list)
- **Submit:** Click "Add Skill Category"

#### Delete Skill Category

- **Location:** Top-right corner of each skill card
- **Button:** Red trash icon
- **Action:** Permanently removes skill category

### 3. **Projects Section**

#### Add New Project

- **Form Location:** Top of Projects Section (Blue box)
- **Fields:**
  - Project Title
  - Project Description (text area)
  - Tech Stack (comma-separated tags)
  - Icon Selection (Code, Database, WiFi/IoT, Zap, Brain/AI)
- **Submit:** Click "Add Project"

#### Delete Project

- **Location:** Top-right corner of each project card
- **Button:** Red trash icon
- **Action:** Permanently removes project

---

## 💾 Data Persistence

### LocalStorage Keys

- `portfolioSkills` - Stores all skill categories
- `portfolioProjects` - Stores all projects

### Data Flow

1. **Initial Load:** Checks localStorage for existing data
2. **No Data:** Initializes with 3 default projects & 3 default skills
3. **Auto-Save:** Every change is automatically saved to localStorage
4. **Persistent:** Data survives page refreshes and browser restarts

### Reset Data

To reset to default data:

1. Open browser DevTools (F12)
2. Go to Application/Storage tab
3. Find Local Storage
4. Delete `portfolioSkills` and `portfolioProjects` keys
5. Refresh page

---

## 🎨 UI/UX Design

### Theme

- **Color Scheme:** Soft Minimalist Slate-50
- **Animations:** Framer Motion
- **Icons:** Lucide React
- **Styling:** Tailwind CSS

### Visual Indicators

- **Add Forms:**
  - Skills: Green border/background
  - Projects: Blue border/background
- **Delete Buttons:** Red with trash icon
- **Logout Button:** Red with logout icon

### Animations

- Login screen fade-in
- Form expand/collapse
- Card hover effects
- Button interactions

---

## 🛠️ Technical Details

### State Management

- `isAdmin` - Boolean for admin mode
- `skills` - Array of skill categories
- `projects` - Array of projects
- `newSkill` - Form state for adding skills
- `newProject` - Form state for adding projects

### Data Structure

#### Skill Object

```javascript
{
  id: 1,
  category: "AI & Data",
  icon: "Brain",
  items: ["Machine Learning", "Python", "TensorFlow"]
}
```

#### Project Object

```javascript
{
  id: 1,
  title: "Project Name",
  description: "Project description...",
  tags: ["React", "Node.js", "MongoDB"],
  icon: "Code2"
}
```

---

## 📝 Usage Tips

1. **Always use descriptive titles** for projects and skill categories
2. **Use comma-separated values** for tags and skill items
3. **Choose appropriate icons** that match the content
4. **Test your changes** by refreshing the page to ensure localStorage persistence
5. **Logout when finished** to protect admin access

---

## 🚀 Future Enhancements (Ideas)

- Edit functionality for existing items
- Image upload for projects
- Categories for projects
- Search/filter functionality
- Export/import data as JSON
- Multiple user roles
- Password change functionality
- Analytics dashboard

---

## ⚠️ Security Note

This is a **client-side only** admin system using localStorage. For production use with sensitive data, implement:

- Server-side authentication
- Database storage
- API endpoints
- Secure password hashing
- Session management
