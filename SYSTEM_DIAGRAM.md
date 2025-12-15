# 🎨 System Visual Overview

```
╔════════════════════════════════════════════════════════════════════════════╗
║                    MANSA PROJECT MANAGEMENT SYSTEM                         ║
║                         Complete Integration                               ║
╚════════════════════════════════════════════════════════════════════════════╝


┌─────────────────────────────────────────────────────────────────────────────┐
│                            🎯 ADMIN DASHBOARD                                │
│                        http://localhost:3000                                 │
└─────────────────────────────────────────────────────────────────────────────┘

┌──────────────────────────────────────────────────────────────────────────────┐
│  Dashboard Home (/dashboard)                                                 │
│  ┌────────────────────────────────────────────────────────────────────────┐  │
│  │  📊 Statistics  │  👥 Members  │  📝 Applications  │  🚀 Projects     │  │
│  └────────────────────────────────────────────────────────────────────────┘  │
│                                                                               │
│  [Manage Projects] [Admin Panel] [Refresh] [Sign Out]                       │
└──────────────────────────────────────────────────────────────────────────────┘
                                        │
                                        │ Click "Manage Projects"
                                        ▼
┌──────────────────────────────────────────────────────────────────────────────┐
│  Projects Management (/dashboard/projects)                                   │
│  ┌────────────────────────────────────────────────────────────────────────┐  │
│  │  📊 Total: 25  │  ⏰ Future: 10  │  🚀 Ongoing: 12  │  ✅ Done: 3   │  │
│  └────────────────────────────────────────────────────────────────────────┘  │
│                                                                               │
│  [🔍 Search...] [Filter: All Status ▼] [🔄 Refresh] [➕ New Project]       │
│                                                                               │
│  Tabs: [All] [Future] [Ongoing]                                             │
│                                                                               │
│  ┌──────────────┐  ┌──────────────┐  ┌──────────────┐                      │
│  │ 📁 Project 1 │  │ 📁 Project 2 │  │ 📁 Project 3 │                      │
│  │ Future       │  │ Ongoing      │  │ Future       │                      │
│  │ Planning     │  │ Active       │  │ Planning     │                      │
│  │──────────────│  │──────────────│  │──────────────│                      │
│  │ 📍 Remote    │  │ 📍 Nairobi   │  │ 📍 Online    │                      │
│  │ 📅 Mar 2024  │  │ 👥 5/20      │  │ 📅 Apr 2024  │                      │
│  │──────────────│  │──────────────│  │──────────────│                      │
│  │ [✏️ Edit]    │  │ [✏️ Edit]    │  │ [✏️ Edit]    │                      │
│  │ [🔄 Transfer]│  │ [🔄 Transfer]│  │ [🔄 Transfer]│                      │
│  │ [🗑️ Delete]  │  │ [🗑️ Delete]  │  │ [🗑️ Delete]  │                      │
│  └──────────────┘  └──────────────┘  └──────────────┘                      │
└──────────────────────────────────────────────────────────────────────────────┘
                                        │
                                        │ All Operations
                                        ▼
┌──────────────────────────────────────────────────────────────────────────────┐
│                        🔌 API CLIENT (lib/api.ts)                            │
│  ┌────────────────────────────────────────────────────────────────────────┐  │
│  │  getProjects()      → Fetch all projects                              │  │
│  │  createProject()    → Add new project                                 │  │
│  │  updateProject()    → Edit project details                            │  │
│  │  deleteProject()    → Remove project                                  │  │
│  │  transferProject()  → Move Future ↔ Ongoing                           │  │
│  │  getProjectStats()  → Get statistics                                  │  │
│  └────────────────────────────────────────────────────────────────────────┘  │
└──────────────────────────────────────────────────────────────────────────────┘
                                        │
                                        │ HTTP Requests
                                        ▼
╔══════════════════════════════════════════════════════════════════════════════╗
║                     🗄️  SUPABASE DATABASE                                    ║
║                   PostgreSQL + REST API                                      ║
╠══════════════════════════════════════════════════════════════════════════════╣
║  📊 projects table                                                           ║
║  ┌────────────────────────────────────────────────────────────────────────┐  ║
║  │ id | title | description | project_type | status | location | ...      │  ║
║  ├────────────────────────────────────────────────────────────────────────┤  ║
║  │ 1  | AI Lab | ML research | future       | planning | Remote   | ...   │  ║
║  │ 2  | Web App| Dashboard   | ongoing      | active   | Nairobi  | ...   │  ║
║  │ 3  | IoT    | Smart home  | future       | planning | Online   | ...   │  ║
║  └────────────────────────────────────────────────────────────────────────┘  ║
║                                                                              ║
║  📝 project_applications table                                               ║
║  ┌────────────────────────────────────────────────────────────────────────┐  ║
║  │ id | project_id | applicant_name | email | skills | status | ...       │  ║
║  └────────────────────────────────────────────────────────────────────────┘  ║
║                                                                              ║
║  👥 community_members table                                                  ║
║  ┌────────────────────────────────────────────────────────────────────────┐  ║
║  │ id | name | email | is_active | ...                                    │  ║
║  └────────────────────────────────────────────────────────────────────────┘  ║
╚══════════════════════════════════════════════════════════════════════════════╝
                                        │
                                        │ HTTP Requests
                                        ▼
┌──────────────────────────────────────────────────────────────────────────────┐
│                  🔌 API CLIENT (lib/supabase-api.ts)                         │
│  ┌────────────────────────────────────────────────────────────────────────┐  │
│  │  getFutureProjects()       → Fetch future projects                    │  │
│  │  getOngoingProjects()      → Fetch ongoing projects                   │  │
│  │  getAllProjects()          → Fetch both categories                    │  │
│  │  verifyMemberEmail()       → Check membership                         │  │
│  │  submitProjectApplication() → Submit application                      │  │
│  └────────────────────────────────────────────────────────────────────────┘  │
└──────────────────────────────────────────────────────────────────────────────┘
                                        │
                                        │ Fetch & Display
                                        ▼
┌─────────────────────────────────────────────────────────────────────────────┐
│                            🌐 MAIN WEBSITE                                   │
│                      http://localhost:3001                                   │
└─────────────────────────────────────────────────────────────────────────────┘

┌──────────────────────────────────────────────────────────────────────────────┐
│  Projects Page (/projects)                                                   │
│  ┌────────────────────────────────────────────────────────────────────────┐  │
│  │              🎨 MANSA-TO-MANSA PROJECTS                                │  │
│  │         Empowering African Students Worldwide                          │  │
│  └────────────────────────────────────────────────────────────────────────┘  │
│                                                                               │
│  Tabs: [🚀 Ongoing Projects] [⏰ Future Projects]                           │
│                                                                               │
│  ┌──────────────────┐  ┌──────────────────┐  ┌──────────────────┐          │
│  │ 🖼️ Project Image │  │ 🖼️ Project Image │  │ 🖼️ Project Image │          │
│  │ ──────────────── │  │ ──────────────── │  │ ──────────────── │          │
│  │ AI Research Lab  │  │ Web Dashboard    │  │ IoT Smart Home   │          │
│  │ ──────────────── │  │ ──────────────── │  │ ──────────────── │          │
│  │ Exploring ML     │  │ Admin panel for  │  │ Home automation  │          │
│  │ applications...  │  │ community mgmt.. │  │ with sensors...  │          │
│  │ ──────────────── │  │ ──────────────── │  │ ──────────────── │          │
│  │ 📍 Remote        │  │ 📍 Nairobi       │  │ 📍 Online        │          │
│  │ 📅 Mar 15, 2024  │  │ 👥 5/20 members  │  │ 📅 Apr 1, 2024   │          │
│  │ ──────────────── │  │ ──────────────── │  │ ──────────────── │          │
│  │ [Join Project ➤] │  │ [Join Project ➤] │  │ [Join Project ➤] │          │
│  └──────────────────┘  └──────────────────┘  └──────────────────┘          │
└──────────────────────────────────────────────────────────────────────────────┘
                                        │
                                        │ Click "Join Project"
                                        ▼
┌──────────────────────────────────────────────────────────────────────────────┐
│  Application Modal                                                           │
│  ┌────────────────────────────────────────────────────────────────────────┐  │
│  │  📝 Apply to: AI Research Lab                                         │  │
│  │  ──────────────────────────────────────────────────────────────────── │  │
│  │  👤 Full Name:     [________________]                                 │  │
│  │  📧 Email:         [________________]                                 │  │
│  │  🛠️  Skills:        [________________]                                 │  │
│  │  💬 Motivation:    [________________]                                 │  │
│  │                    [________________]                                 │  │
│  │                    [________________]                                 │  │
│  │  ──────────────────────────────────────────────────────────────────── │  │
│  │  [Cancel] [Submit Application]                                        │  │
│  └────────────────────────────────────────────────────────────────────────┘  │
│                                                                               │
│  ✅ Success: Application submitted! Check your email for updates.           │
└──────────────────────────────────────────────────────────────────────────────┘


╔══════════════════════════════════════════════════════════════════════════════╗
║                          🔄 DATA FLOW SUMMARY                                ║
╠══════════════════════════════════════════════════════════════════════════════╣
║                                                                              ║
║  1️⃣  Admin creates project in Dashboard                                     ║
║       ↓                                                                      ║
║  2️⃣  API saves to Supabase Database                                         ║
║       ↓                                                                      ║
║  3️⃣  Website fetches latest projects                                        ║
║       ↓                                                                      ║
║  4️⃣  User sees project and applies                                          ║
║       ↓                                                                      ║
║  5️⃣  Application saved to database                                          ║
║       ↓                                                                      ║
║  6️⃣  Admin reviews in Dashboard                                             ║
║       ↓                                                                      ║
║  7️⃣  Admin approves/rejects                                                 ║
║       ↓                                                                      ║
║  8️⃣  User receives notification                                             ║
║                                                                              ║
╚══════════════════════════════════════════════════════════════════════════════╝


╔══════════════════════════════════════════════════════════════════════════════╗
║                         ✨ KEY FEATURES MATRIX                               ║
╠══════════════════════════════════════════════════════════════════════════════╣
║                                                                              ║
║  Feature              │ Dashboard    │ Website      │ Database              ║
║  ────────────────────┼──────────────┼──────────────┼───────────────────    ║
║  Create Projects     │ ✅ Full Form │ ❌ View Only │ ✅ Stores Data        ║
║  Edit Projects       │ ✅ Full Edit │ ❌ View Only │ ✅ Updates Data       ║
║  Delete Projects     │ ✅ With Conf │ ❌ View Only │ ✅ Removes Data       ║
║  Transfer Projects   │ ✅ Available │ ❌ N/A       │ ✅ Updates Type       ║
║  View Projects       │ ✅ All       │ ✅ All       │ ✅ Source             ║
║  Filter Projects     │ ✅ Advanced  │ ✅ By Tab    │ ✅ SQL Queries        ║
║  Search Projects     │ ✅ Real-time │ ❌ N/A       │ ✅ LIKE Queries       ║
║  Statistics          │ ✅ Dashboard │ ❌ N/A       │ ✅ Aggregation        ║
║  Apply to Project    │ ❌ N/A       │ ✅ Modal     │ ✅ Saves              ║
║  Review Applications │ ✅ Dashboard │ ❌ N/A       │ ✅ Status Updates     ║
║                                                                              ║
╚══════════════════════════════════════════════════════════════════════════════╝


╔══════════════════════════════════════════════════════════════════════════════╗
║                         🚀 TECHNOLOGY STACK                                  ║
╠══════════════════════════════════════════════════════════════════════════════╣
║                                                                              ║
║  Frontend (Dashboard)                                                        ║
║  ├─ Next.js 14                     Modern React framework                   ║
║  ├─ TypeScript                     Type safety                              ║
║  ├─ Tailwind CSS                   Utility-first CSS                        ║
║  ├─ shadcn/ui                      Component library                        ║
║  └─ Framer Motion                  Animations                               ║
║                                                                              ║
║  Frontend (Website)                                                          ║
║  ├─ Next.js 14                     Modern React framework                   ║
║  ├─ TypeScript                     Type safety                              ║
║  ├─ Tailwind CSS                   Styling                                  ║
║  └─ React Icons                    Icon library                             ║
║                                                                              ║
║  Backend                                                                     ║
║  ├─ Supabase                       PostgreSQL database                      ║
║  ├─ REST API                       RESTful endpoints                        ║
║  ├─ Row Level Security             Authorization                            ║
║  └─ Real-time                      Live updates                             ║
║                                                                              ║
║  Development                                                                 ║
║  ├─ npm/pnpm                       Package management                       ║
║  ├─ ESLint                         Code linting                             ║
║  ├─ Git                            Version control                          ║
║  └─ VS Code                        IDE                                      ║
║                                                                              ║
╚══════════════════════════════════════════════════════════════════════════════╝


   ⭐ ENTERPRISE-GRADE ⭐  PRODUCTION-READY ⭐  FULLY INTEGRATED ⭐
