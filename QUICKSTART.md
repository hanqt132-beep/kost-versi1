# ⚡ QUICK START GUIDE

## 🚀 Get Running in 3 Minutes

### **Step 1: Setup (30 seconds)**
```bash
# Extract files
# Navigate to project directory
cd enterprise-saas-platform

# Install dependencies
npm install
```

### **Step 2: Choose Your App (10 seconds)**

Edit `src/main.tsx` - Line 5:

```typescript
// OPTION 1: NEW Enterprise Platform (RECOMMENDED)
import App from './AppNew'  // ✅ Use this for production

// OPTION 2: Legacy Kost App (for comparison)
// import { App } from './App'
```

### **Step 3: Run (10 seconds)**
```bash
npm run dev
```

Open: `http://localhost:5173`

---

## 👤 LOGIN CREDENTIALS

### **Admin Dashboard**
- Username: `admin`
- Password: `Admin123!`

### **User Workspace**
- Username: `user`
- Password: `User123!`

---

## 🎯 WHAT TO EXPLORE

### **1. Landing Page (Public)**
- Professional institutional homepage
- Trust indicators
- Feature showcase
- Pricing cards
- Click "Get Started" or "Sign In"

### **2. Admin Dashboard (Use admin login)**
- **Left Sidebar:** Navigate features
- **KPI Cards:** Revenue, transactions, users
- **Users Tab:** Manage user accounts
- **Transactions Tab:** Monitor payments
- **Analytics Tab:** View insights
- **Settings Tab:** Configure system

### **3. User Dashboard (Use user login)**
- **Overview Tab:** Quick stats & activity
- **Subscription Tab:** Plan management
- **Transactions Tab:** Payment history
- **Profile Tab:** Avatar & info management

---

## 🎨 QUICK CUSTOMIZATION

### **Change Brand Colors**
Edit: `src/config/design-system.ts`

```typescript
export const COLORS = {
  primary: {
    500: '#3B82F6',  // Your brand blue
    600: '#2563EB',
  },
  // ... customize more
}
```

### **Update Logo**
Replace in:
- `src/components/pages/LandingPageNew.tsx`
- `src/components/pages/AdminDashboardNew.tsx`
- `src/components/pages/UserDashboardNew.tsx`

### **Change Platform Name**
Search and replace "KostApp" with your brand name.

---

## 💳 PAYMENT SETUP (Optional)

### **When Ready for Real Payments:**

1. **Get Gateway Credentials**
   - Sign up: Midtrans, Xendit, Duitku, or Stripe
   - Get sandbox credentials first

2. **Create `.env`**
   ```env
   VITE_MIDTRANS_CLIENT_KEY=your_key
   VITE_API_URL=https://api.yourplatform.com
   ```

3. **Setup Backend**
   - See `src/services/payment.service.ts` for API structure
   - Implement webhook handlers
   - Connect to your database

---

## 🏗️ PROJECT STRUCTURE (Quick Reference)

```
src/
├── AppNew.tsx              # 🆕 NEW Enterprise app (USE THIS)
├── App.tsx                 # Legacy app (comparison)
│
├── config/
│   └── design-system.ts    # Colors, typography, spacing
│
├── services/
│   └── payment.service.ts  # Payment gateway integration
│
├── components/
│   ├── pages/
│   │   ├── LandingPageNew.tsx      # Landing page
│   │   ├── AdminDashboardNew.tsx   # Admin dashboard
│   │   └── UserDashboardNew.tsx    # User dashboard
│   │
│   └── auth/
│       └── AuthModalNew.tsx        # Login/Register
│
├── store/
│   └── useStore.ts         # State management
│
└── types/
    └── index.ts            # TypeScript types
```

---

## 📝 COMMON TASKS

### **Add New Admin Feature**
1. Open `src/components/pages/AdminDashboardNew.tsx`
2. Add tab to `sidebarItems` array
3. Create new view component
4. Add to switch statement in `renderView`

### **Add Subscription Plan**
1. Open `src/components/pages/UserDashboardNew.tsx`
2. Update `plans` array in `SubscriptionTab`
3. Add plan to types: `src/types/index.ts`

### **Customize Landing Page**
1. Open `src/components/pages/LandingPageNew.tsx`
2. Edit hero section text
3. Update feature cards
4. Modify pricing cards

---

## 🐛 QUICK FIXES

### **App Won't Start**
```bash
rm -rf node_modules package-lock.json
npm install
npm run dev
```

### **Styles Look Wrong**
1. Check `src/index.css` is imported in `main.tsx`
2. Clear browser cache
3. Restart dev server

### **Login Not Working**
1. Check browser console for errors
2. Verify localStorage is enabled
3. Try with demo credentials:
   - `admin` / `Admin123!`
   - `user` / `User123!`

---

## 🎯 NEXT STEPS

1. ✅ **Explore the platform** (all features)
2. ✅ **Read README.md** (comprehensive guide)
3. ✅ **Read ARCHITECTURE.md** (technical deep-dive)
4. ✅ **Customize branding** (colors, logo, name)
5. ✅ **Plan backend integration** (API, database)
6. ✅ **Setup payment gateway** (when ready)
7. ✅ **Deploy to production** (Vercel, Netlify, etc.)

---

## 📚 DOCUMENTATION

- **README.md** - Complete usage guide
- **ARCHITECTURE.md** - Technical documentation
- **Code comments** - Inline documentation

---

## ⚡ BUILD FOR PRODUCTION

```bash
# Create production build
npm run build

# Preview production build
npm run preview

# Deploy dist/ folder to your hosting
```

---

## 🎓 IMPORTANT NOTES

1. **This is NOT a template** - It's production-grade architecture
2. **Use AppNew.tsx** - The new enterprise platform
3. **Read docs** - ARCHITECTURE.md has everything
4. **Security first** - Never expose API keys
5. **Test thoroughly** - Before showing to stakeholders

---

## 🏁 CHECKLIST

Before presenting:

- [ ] App runs without errors
- [ ] Both admin and user dashboards work
- [ ] Authentication functions properly
- [ ] Responsive on mobile
- [ ] No console warnings
- [ ] Professional appearance maintained

---

**You're ready! Start with `npm run dev`**

© 2026 Enterprise SaaS Platform
