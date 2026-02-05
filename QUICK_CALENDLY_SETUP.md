# 🚀 QUICK CALENDLY SETUP (5 MINUTES)

## ⚡ STEP-BY-STEP

### Step 1: Create Calendly Account (2 minutes)
1. Go to: **https://calendly.com/signup**
2. Sign up with your email (free plan works perfectly)
3. Choose username (e.g., `drnaela` or `irisathena`)

### Step 2: Create Event Type (2 minutes)
1. Click "**+ New Event Type**"
2. Select "**One-on-One**"
3. Fill in:
   - **Event name**: `Clinic Demo` or `IrisAthena Demo`
   - **Location**: Zoom/Google Meet/Phone (your choice)
   - **Duration**: 30 minutes (recommended)
   - **Description**: "See IrisAthena in action with a personalized demo"

### Step 3: Set Availability (1 minute)
1. Click "**Availability**" in left sidebar
2. Set your working hours
3. Connect your calendar (Google/Outlook)
4. Save

### Step 4: Get Your Link
After creating the event, you'll see a link like:
```
https://calendly.com/YOUR-USERNAME/clinic-demo
```

Copy this link!

### Step 5: Update Hero.tsx
Open `src/components/Hero.tsx` and update line 27:

**Change from**:
```tsx
url: 'https://calendly.com/irisathena/demo'
```

**Change to**:
```tsx
url: 'https://calendly.com/YOUR-USERNAME/YOUR-EVENT-NAME'
```

### Step 6: Test
```bash
npm run dev
```

Click "Book Clinic Demo" → Should now show your calendar!

---

## 📸 VISUAL GUIDE

1. **Sign Up Screen**: Enter email, create password
2. **Welcome Screen**: Choose your username
3. **Create Event**: Click "+ New Event Type"
4. **Configure Event**: 
   - Name: "Clinic Demo"
   - Duration: 30 min
   - Location: Zoom
5. **Copy Link**: From event settings
6. **Update Code**: Paste into Hero.tsx
7. **Test**: npm run dev → click button → see calendar!

---

## ✅ WHAT YOU'LL SEE

**Before** (current): Click button → Error or blank page  
**After** (fixed): Click button → Your calendar pops up with available times!

---

## 🆘 NEED HELP?

**Can't create account?** Use temporary email if needed  
**Don't want to use Calendly?** See OPTION 2 or 3 below  
**Link not working?** Make sure event is set to "Public"  

---

## ⚡ FASTER OPTION: Use Email Link Instead

If you don't want Calendly right now, we can change button to:
```tsx
onClick={() => window.location.href = 'mailto:hello@irisathena.co?subject=Book%20Demo'}
```

This opens email client with pre-filled subject.

