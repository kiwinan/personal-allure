# 📅 BOOKING OPTIONS - Choose What Works for You

## 🎯 CURRENT STATUS

**Button says**: "Book Clinic Demo"  
**Currently does**: Opens email to `hello@irisathena.co`  
**You need**: Real calendar booking system

---

## 🚀 3 OPTIONS (Choose One)

### ✅ OPTION 1: Email (CURRENT - Works Now)
**Status**: ✅ Already implemented  
**Setup Time**: 0 minutes (already done)  
**Cost**: Free  
**How it works**: Button opens email client

**Pros**:
- ✅ Works immediately
- ✅ No account needed
- ✅ Simple

**Cons**:
- ❌ Manual scheduling (you reply to each email)
- ❌ No calendar integration
- ❌ More work for you

**To use**: Nothing! Already working.

---

### ✅ OPTION 2: Calendly (RECOMMENDED)
**Status**: ⏭️ Needs 5-minute setup  
**Setup Time**: 5 minutes  
**Cost**: Free (Basic plan)  
**How it works**: Beautiful popup calendar, auto-schedules

**Pros**:
- ✅ Professional appearance
- ✅ Auto-schedules meetings
- ✅ Sends confirmations/reminders
- ✅ Integrates with Google/Outlook
- ✅ Shows your availability automatically

**Cons**:
- ⏰ 5 minutes to set up account

**Setup Steps**:
1. Go to https://calendly.com/signup
2. Create account (free)
3. Create "Clinic Demo" event (30 min)
4. Copy your link (e.g., `https://calendly.com/yourname/demo`)
5. Update `Hero.tsx` line 27 with your link
6. Uncomment the Calendly code (currently commented out)

**See**: `QUICK_CALENDLY_SETUP.md` for detailed instructions

---

### ✅ OPTION 3: Google Calendar Appointment Slots (FREE)
**Status**: ⏭️ Needs 3-minute setup  
**Setup Time**: 3 minutes  
**Cost**: Free  
**How it works**: Google Calendar's built-in booking

**Pros**:
- ✅ Free
- ✅ No additional account (uses Google)
- ✅ Simple setup

**Cons**:
- ❌ Less professional than Calendly
- ❌ Requires Google account

**Setup Steps**:
1. Go to https://calendar.google.com
2. Click "+" → Create appointment schedule
3. Name: "Clinic Demo"
4. Set duration: 30 min
5. Set availability hours
6. Copy booking link
7. Update `Hero.tsx` with:
```tsx
window.open("YOUR-GOOGLE-CALENDAR-LINK", "_blank");
```

---

### ✅ OPTION 4: Calendly Alternative (Cal.com) - Open Source
**Status**: ⏭️ Needs setup  
**Setup Time**: 10 minutes  
**Cost**: Free (self-hosted) or $12/mo  
**How it works**: Like Calendly but open-source

**Pros**:
- ✅ Open source
- ✅ More customization
- ✅ Can self-host

**Cons**:
- ⏰ Longer setup

**Setup**: https://cal.com

---

## 🎯 RECOMMENDATION

### For Immediate Use:
**Use EMAIL** (current) - Already working, you can reply manually

### For Professional Setup (This Week):
**Use CALENDLY** - Best UX, most professional, saves time

### Quick Decision Matrix:

| Need | Best Option |
|------|-------------|
| **Works now** | Email (current) |
| **Most professional** | Calendly |
| **Fastest to set up** | Google Calendar |
| **Open source** | Cal.com |
| **No additional accounts** | Google Calendar |

---

## 🔧 HOW TO SWITCH

### From Email → Calendly:

1. Set up Calendly account
2. Open `src/components/Hero.tsx`
3. Find the `openCalendlyPopup` function (around line 22)
4. **Comment out** email line:
```tsx
// window.location.href = 'mailto:...';
```
5. **Uncomment** Calendly code:
```tsx
if (window.Calendly) {
  window.Calendly.initPopupWidget({
    url: 'https://calendly.com/YOUR-USERNAME/YOUR-EVENT'
  });
}
```
6. Update URL with your Calendly link
7. Save & test: `npm run dev`

### From Email → Google Calendar:

1. Create appointment schedule in Google Calendar
2. Open `src/components/Hero.tsx`
3. Replace email line with:
```tsx
window.open("YOUR-GOOGLE-CALENDAR-BOOKING-LINK", "_blank");
```
4. Save & test

---

## ✅ TESTING

### Test Email (Current):
```bash
npm run dev
```
- Click "Book Clinic Demo"
- Should open email client
- Check email is pre-filled correctly

### Test Calendly (When Set Up):
```bash
npm run dev
```
- Click "Book Clinic Demo"
- Should show popup calendar overlay
- Should see available time slots
- Should be able to book

---

## 📧 EMAIL UPDATE

**Current email**: `hello@irisathena.co`

To change it:
```tsx
// In Hero.tsx, line ~24
window.location.href = 'mailto:YOUR-EMAIL@example.com?subject=Book%20Clinic%20Demo';
```

---

## ❓ QUESTIONS?

**Which should I use?**  
→ Calendly for best UX, or keep email for now if busy

**Can I switch later?**  
→ Yes! Just update 2 lines of code

**Does email work on mobile?**  
→ Yes, opens default mail app

**Is Calendly free?**  
→ Yes, basic plan is free forever

---

## 🚀 MY RECOMMENDATION

**Today**: Keep email (already working) ✅  
**This Week**: Set up Calendly (5 min) → Better UX, saves you time  
**Future**: Add webhook to your backend for auto-notifications

You can switch anytime by editing 2 lines in `Hero.tsx`!

