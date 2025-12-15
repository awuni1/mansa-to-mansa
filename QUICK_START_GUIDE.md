# Quick Start Guide - Mansa Backend Integration

## 🚀 Deploy in 5 Minutes

### Step 1: Run Database Migrations (2 minutes)

1. Open [Supabase Dashboard](https://app.supabase.com) → SQL Editor

2. Copy & run `001_add_project_metadata.sql`:
   ```sql
   -- Adds 17 new fields to projects table
   -- Creates indexes and triggers
   ```

3. Copy & run `002_seed_sample_projects.sql`:
   ```sql
   -- Inserts 5 sample projects with full metadata
   ```

4. Verify:
   ```sql
   SELECT id, title, domain_tags, priority FROM projects;
   ```
   You should see 5 projects.

---

### Step 2: Update Backend Config (1 minute)

1. Get connection string from Supabase:
   - Settings → Database → Connection String (URI tab)

2. Update on Render.com:
   - Dashboard → mansa-backend → Environment
   - Update `DATABASE_URL` variable
   - Save (triggers autodeploy)

---

### Step 3: Test (2 minutes)

Wait 2-3 minutes for Render to redeploy, then test:

```bash
curl https://mansa-backend-1rr8.onrender.com/api/projects/
```

**Expected**: JSON with 5 projects including domain_tags, priority, etc.

---

### Step 4: View on Frontend

```bash
cd mansa-to-mansa
npm run dev
```

Visit: http://localhost:3000/projects

**You should see**:
- ✅ 5 projects loading from backend
- ✅ Priority badges (color-coded)
- ✅ Domain tags (green accents)
- ✅ Project leads
- ✅ All metadata displayed

---

## 📋 What You Get

### 5 Sample Projects

1. **Mansa AI Research Initiative** (Future, High Priority)
   - Domains: AI, ML, Research, Ethics

2. **CyberSecurity Training Platform** (Future, Critical Priority)
   - Domains: CyberSecurity, Education, Cloud

3. **Digital Health Records System** (Ongoing, High Priority)
   - Domains: BIOTECH, Blockchain, CyberSecurity

4. **Agricultural AI Prediction System** (Ongoing, High Priority)
   - Domains: AI, ML, IoT

5. **Quantum Computing Research Lab** (Future, Medium Priority)
   - Domains: Quantum Computing, Research, Physics

### 17 New Project Fields

**Core Metadata**:
- objectives
- deliverables

**Focal Person**:
- focal_person_id
- focal_person_name
- focal_person_email

**Organization**:
- domain_tags (array)
- priority (low/medium/high/critical)

**Resources**:
- human_skills_required
- platform_requirements
- devices_required
- resources_needed (JSON)

**Timeline & Budget**:
- timeline_start
- timeline_end
- budget_estimate
- current_budget

**Execution**:
- is_concurrent

---

## 🔍 API Filters

```bash
# Filter by type
/api/projects/?project_type=future
/api/projects/?project_type=ongoing

# Filter by priority
/api/projects/?priority=high
/api/projects/?priority=critical

# Filter by domain
/api/projects/?domain_tags__contains=AI
/api/projects/?domain_tags__contains=CyberSecurity

# Combine filters
/api/projects/?project_type=future&priority=high
```

---

## 📁 Files Modified

### Backend
- ✅ `apps/platform/models.py` - Added 17 new fields
- ✅ `migrations/001_add_project_metadata.sql` - Database schema
- ✅ `migrations/002_seed_sample_projects.sql` - Sample data

### Frontend
- ✅ `src/types/projects.ts` - Added metadata types
- ✅ `src/lib/api.ts` - Updated API interface
- ✅ `src/app/projects/page.tsx` - Enhanced UI

---

## ⚠️ Troubleshooting

**Backend returns 500 errors?**
→ Update DATABASE_URL on Render.com

**No projects showing?**
→ Run migrations #1 and #2 on Supabase

**Frontend shows error?**
→ Check browser console, test backend directly

---

## 📚 Full Documentation

- **Setup Guide**: `mansa-backend/SETUP_INSTRUCTIONS.md`
- **Complete Summary**: `BACKEND_INTEGRATION_COMPLETE.md`
- **Test Report**: `BACKEND_API_TEST_REPORT.md`

---

## ✅ Deployment Checklist

- [ ] Run `001_add_project_metadata.sql` on Supabase
- [ ] Run `002_seed_sample_projects.sql` on Supabase
- [ ] Verify 5 projects in database
- [ ] Update DATABASE_URL on Render
- [ ] Wait for Render to redeploy
- [ ] Test backend endpoint
- [ ] Test frontend display
- [ ] Verify priority badges show
- [ ] Verify domain tags show
- [ ] All done! 🎉

---

That's it! Your backend is now fully integrated with comprehensive project metadata.
