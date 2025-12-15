# 🚀 Quick Reference - Mansa Project Management

## 🎯 URLs

### Dashboard
```
http://localhost:3000/dashboard
http://localhost:3000/dashboard/projects
```

### Main Website
```
http://localhost:3000/projects  (or 3001 if dashboard is on 3000)
```

---

## 🔑 Key Commands

### Start Dashboard
```bash
cd dashboard/dashboard
npm run dev
```

### Start Website
```bash
cd mansa-redesign
npm run dev
```

---

## 📁 Important Files

### Dashboard Files
```
✅ src/app/dashboard/projects/page.tsx    # Project management UI
✅ src/lib/api.ts                         # Dashboard API client
✅ src/integrations/supabase/client.ts    # Supabase config
```

### Website Files
```
✅ src/app/projects/page.tsx              # Projects display
✅ src/lib/supabase-api.ts                # Website API client
```

---

## 🎨 Dashboard Features

| Action | Button/Location | Result |
|--------|----------------|---------|
| **Create Project** | "New Project" button | Opens create modal |
| **Edit Project** | "Edit" on project card | Opens edit modal |
| **Delete Project** | Trash icon | Confirmation → Delete |
| **Transfer Project** | "Transfer" button | Move Future ↔ Ongoing |
| **Search** | Top search bar | Filter in real-time |
| **Filter Status** | Status dropdown | Show by status |
| **Refresh** | "Refresh" button | Reload all data |
| **View Stats** | Top cards | See project counts |

---

## 📊 Project Fields

### Required
- **Title** ✅ (string)
- **Description** (text)

### Optional
- **Project Type** (future | ongoing)
- **Status** (planning | active | completed | on_hold)
- **Location** (string, default: "Remote")
- **Launch Date** (date)
- **Max Participants** (number)
- **Image URL** (string)
- **Tags** (JSON array)

---

## 🔄 Workflow Examples

### Example 1: Create Future Project
```
1. Click "New Project"
2. Title: "AI Research Lab"
3. Description: "Exploring machine learning"
4. Type: "Future"
5. Status: "Planning"
6. Location: "Remote"
7. Launch Date: 2024-03-15
8. Max Participants: 20
9. Click "Create Project"
✅ Project appears in Future tab
```

### Example 2: Transfer to Ongoing
```
1. Find project in Future tab
2. Click "Transfer" button
3. Click "Move to Ongoing Projects"
✅ Project moves to Ongoing tab
✅ Website shows it in "Ongoing Projects"
```

### Example 3: Edit Project
```
1. Click "Edit" on project card
2. Change title or description
3. Update any field
4. Click "Update Project"
✅ Changes save immediately
✅ Website shows updated info
```

---

## 🐛 Common Issues

### Issue: Can't see projects on website
**Fix**: 
1. Check .env.local has Supabase credentials
2. Refresh the page (Ctrl+R)
3. Check browser console for errors

### Issue: Can't create project
**Fix**:
1. Make sure you're logged in as admin
2. Fill all required fields (title)
3. Check network tab for API errors

### Issue: Projects not updating
**Fix**:
1. Hard refresh website (Ctrl+Shift+R)
2. Check if dashboard saved successfully
3. Verify Supabase connection

---

## 📞 Quick Checks

### Is Supabase Connected?
```bash
# Check if environment variables exist
cat dashboard/dashboard/.env.local
cat mansa-redesign/.env.local

# Should see:
# NEXT_PUBLIC_SUPABASE_URL=https://...
# NEXT_PUBLIC_SUPABASE_ANON_KEY=eyJ...
```

### Is Server Running?
```bash
# Check ports
netstat -ano | findstr :3000
netstat -ano | findstr :3001

# Should see LISTENING status
```

### Check Database
1. Go to: https://supabase.com
2. Open your project
3. Go to Table Editor
4. Check `projects` table has data

---

## 🎉 Success Indicators

✅ Dashboard loads without errors
✅ Can create new projects
✅ Projects appear in list immediately
✅ Website shows projects from database
✅ Can transfer projects between categories
✅ Can edit and delete projects
✅ Statistics update in real-time
✅ Toast notifications appear for all actions

---

## 📚 Documentation Files

1. **IMPLEMENTATION_SUMMARY.md** - Overview and architecture
2. **PROJECT_MANAGEMENT_SYSTEM.md** - Complete technical docs
3. **TESTING_GUIDE.md** - Step-by-step testing
4. **THIS FILE** - Quick reference

---

## 💡 Pro Tips

1. **Always refresh website** after dashboard changes
2. **Use search** to find projects quickly in dashboard
3. **Check statistics cards** to verify changes
4. **Read toast messages** for confirmation
5. **Use browser DevTools** to debug issues
6. **Check Supabase logs** for backend errors

---

## 🚀 Ready to Start?

1. ✅ Start dashboard: `cd dashboard/dashboard && npm run dev`
2. ✅ Start website: `cd mansa-redesign && npm run dev`
3. ✅ Open: http://localhost:3000/dashboard/projects
4. ✅ Click "New Project"
5. ✅ Create your first project!
6. ✅ Visit website to see it live!

---

**Need more help?**
- Read: PROJECT_MANAGEMENT_SYSTEM.md
- Follow: TESTING_GUIDE.md
- Contact: Development team

**You're all set! 🎊**
