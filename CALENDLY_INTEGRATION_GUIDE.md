# 📅 CALENDLY INTEGRATION GUIDE - Book Clinic Demo

**Status**: ✅ **IMPLEMENTED - Popup Widget (Best UX)**  
**Date**: January 30, 2026  
**Component**: `Hero.tsx` - "Book Clinic Demo" button

---

## 🎯 WHAT WAS IMPLEMENTED

### ✅ Calendly Popup Widget Integration
The "Book Clinic Demo" button now opens a **beautiful popup modal** overlay with the Calendly booking interface instead of opening a new tab.

**Benefits**:
- ✅ Better UX (stays on your site)
- ✅ Mobile-responsive
- ✅ Professional appearance
- ✅ Tracks conversions better
- ✅ Fallback to new tab if script fails to load

---

## 🔧 FILES MODIFIED

### 1. **`index.html`** - Added Calendly Scripts
```html
<!-- Calendly Widget Scripts -->
<link href="https://assets.calendly.com/assets/external/widget.css" rel="stylesheet" />
<script src="https://assets.calendly.com/assets/external/widget.js" type="text/javascript" async></script>
```

**Location**: Line 90-91 (before `</head>` tag)

### 2. **`src/components/Hero.tsx`** - Added Popup Logic
```tsx
const openCalendlyPopup = () => {
  // @ts-ignore - Calendly widget loaded via script
  if (window.Calendly) {
    // @ts-ignore
    window.Calendly.initPopupWidget({
      url: 'https://calendly.com/irisathena/demo'
    });
  } else {
    // Fallback: open in new tab if Calendly script not loaded
    window.open("https://calendly.com/irisathena/demo", "_blank");
  }
};
```

**Button Updated**:
```tsx
<Button
  size="lg"
  variant="outline"
  onClick={openCalendlyPopup}  // ← Changed from window.open
  className="text-base px-8 bg-background/50 backdrop-blur-sm hover:bg-background/80"
>
  Book Clinic Demo
</Button>
```

---

## 📋 SETUP INSTRUCTIONS

### ✅ Step 1: Set Up Your Calendly Account (If Not Done)

1. **Go to**: https://calendly.com/signup
2. **Sign up** with your email (free plan works)
3. **Create an Event Type**:
   - Name: "Clinic Demo" or "IrisAthena Demo"
   - Duration: 30 minutes (recommended)
   - Location: Zoom/Google Meet/Phone
4. **Get Your URL**: Will be `https://calendly.com/YOUR-USERNAME/demo`

### ✅ Step 2: Update Your Calendly URL

**Current URL in code**: `https://calendly.com/irisathena/demo`

**To change it**:

```tsx
// In Hero.tsx, line ~24
const openCalendlyPopup = () => {
  if (window.Calendly) {
    window.Calendly.initPopupWidget({
      url: 'https://calendly.com/YOUR-USERNAME/YOUR-EVENT-TYPE'  // ← Change this
    });
  } else {
    window.open("https://calendly.com/YOUR-USERNAME/YOUR-EVENT-TYPE", "_blank");
  }
};
```

**Example**:
- If your Calendly username is `drnaela`
- And your event is called `clinic-demo`
- URL becomes: `https://calendly.com/drnaela/clinic-demo`

---

## 🧪 TESTING

### Test Locally:
```bash
cd /Users/apple/drnaela_platform/allure-static-site
npm run dev
```

1. Open http://localhost:5173
2. Click "**Book Clinic Demo**" button
3. Calendly popup should appear as an overlay
4. You should see your event type, available times, and booking form

### Expected Behavior:
✅ Popup modal appears centered on screen  
✅ Background darkens (overlay effect)  
✅ You can close popup with X button  
✅ Booking form works  
✅ Mobile responsive  

### Fallback Test:
If Calendly script fails to load:
- Button will open Calendly in a new tab instead
- User can still book (graceful degradation)

---

## 🎨 CUSTOMIZATION OPTIONS

### Option 1: Change Popup Appearance (Advanced)
```tsx
window.Calendly.initPopupWidget({
  url: 'https://calendly.com/irisathena/demo',
  
  // Optional customizations:
  prefill: {
    name: 'John Doe',          // Pre-fill name
    email: 'john@example.com', // Pre-fill email
    customAnswers: {
      a1: 'Facial Analysis'    // Pre-fill custom questions
    }
  },
  
  utm: {
    utmCampaign: 'irisathena-hero',
    utmSource: 'website',
    utmMedium: 'button'
  }
});
```

### Option 2: Inline Embed (Show Calendar Directly on Page)

Create a new component `CalendlyEmbed.tsx`:

```tsx
import React, { useEffect } from 'react';

const CalendlyEmbed = () => {
  useEffect(() => {
    // @ts-ignore
    if (window.Calendly) {
      // @ts-ignore
      window.Calendly.initInlineWidget({
        url: 'https://calendly.com/irisathena/demo',
        parentElement: document.getElementById('calendly-inline-widget'),
        prefill: {},
        utm: {}
      });
    }
  }, []);

  return (
    <div 
      id="calendly-inline-widget" 
      className="min-h-[700px] w-full"
    />
  );
};

export default CalendlyEmbed;
```

Then use it in a dedicated booking page:
```tsx
// In pages/Booking.tsx
import CalendlyEmbed from '@/components/CalendlyEmbed';

export default function Booking() {
  return (
    <section className="py-20">
      <div className="container">
        <h2>Book Your Demo</h2>
        <CalendlyEmbed />
      </div>
    </section>
  );
}
```

### Option 3: Badge Widget (Floating Button)

Add to your main layout:
```tsx
// In App.tsx or Layout.tsx
useEffect(() => {
  // @ts-ignore
  if (window.Calendly) {
    // @ts-ignore
    window.Calendly.initBadgeWidget({
      url: 'https://calendly.com/irisathena/demo',
      text: 'Schedule Demo',
      color: '#8b5cf6',
      textColor: '#ffffff',
      branding: true
    });
  }
}, []);
```

This creates a floating "Schedule Demo" badge in the corner of your site.

---

## 📊 TRACKING & ANALYTICS

### Track Button Clicks
Add analytics to the popup function:

```tsx
const openCalendlyPopup = () => {
  // Track with Google Analytics (if installed)
  if (typeof gtag !== 'undefined') {
    gtag('event', 'click', {
      'event_category': 'Calendly',
      'event_label': 'Hero - Book Clinic Demo',
    });
  }
  
  // Or with other analytics
  console.log('[Analytics] Calendly popup opened');
  
  if (window.Calendly) {
    window.Calendly.initPopupWidget({
      url: 'https://calendly.com/irisathena/demo'
    });
  }
};
```

### Track Successful Bookings
Calendly provides webhook events:

1. Go to Calendly Integrations: https://calendly.com/integrations/webhooks
2. Add webhook URL (your backend endpoint)
3. Subscribe to `invitee.created` event
4. You'll receive a POST request when someone books

---

## 🔒 SECURITY & PRIVACY

### Data Handling:
- ✅ All booking data handled by Calendly (secure)
- ✅ GDPR compliant (Calendly is GDPR ready)
- ✅ No sensitive data stored on your site
- ✅ Calendly handles email confirmations

### Privacy Policy Update:
Add to your privacy policy:
> "We use Calendly for appointment scheduling. When you book a demo, your contact information is collected by Calendly. See [Calendly's Privacy Policy](https://calendly.com/privacy) for details."

---

## 🚀 DEPLOYMENT

### Build & Test:
```bash
cd /Users/apple/drnaela_platform/allure-static-site
npm run build
npm run preview
```

### Deploy to Render:
```bash
git add index.html src/components/Hero.tsx
git commit -m "feat: Add Calendly popup integration for Book Clinic Demo"
git push origin main
```

Render will auto-deploy when you push to main.

---

## 🐛 TROUBLESHOOTING

### Issue 1: Popup Doesn't Open
**Cause**: Calendly script not loaded  
**Fix**: Check browser console for errors  
**Fallback**: Button opens in new tab automatically

### Issue 2: Wrong Event Shows
**Cause**: URL is incorrect  
**Fix**: Update URL in `Hero.tsx` line ~24

### Issue 3: Popup Too Small on Mobile
**Cause**: Calendly CSS not loaded  
**Fix**: Verify `widget.css` link in `index.html`

### Issue 4: TypeScript Errors
**Cause**: `window.Calendly` not typed  
**Fix**: Add to `src/types/global.d.ts`:
```ts
interface Window {
  Calendly: {
    initPopupWidget: (options: { url: string }) => void;
    initInlineWidget: (options: any) => void;
    initBadgeWidget: (options: any) => void;
  };
}
```

---

## 📈 CONVERSION OPTIMIZATION TIPS

### 1. Add Trust Signals
```tsx
<Button onClick={openCalendlyPopup}>
  <Calendar className="mr-2" />
  Book Clinic Demo
  <span className="ml-2 text-xs opacity-75">30 min • Free</span>
</Button>
```

### 2. Emphasize Value
Update button copy:
- "Book Your Free Demo" (emphasizes free)
- "Schedule Expert Consultation" (emphasizes expertise)
- "See IrisAthena Live" (emphasizes action)

### 3. Add Urgency (Optional)
```tsx
<p className="text-sm text-muted-foreground mt-2">
  Limited spots available this week
</p>
```

### 4. A/B Test Button Placement
- Test in hero vs after sample report
- Test as floating badge vs static button
- Track which converts better

---

## 🔗 USEFUL LINKS

- **Calendly Help**: https://help.calendly.com/
- **Widget Documentation**: https://help.calendly.com/hc/en-us/articles/223147027-Embed-options-overview
- **Webhooks**: https://developer.calendly.com/api-docs/ZG9jOjQ5NzY2MDI-webhooks-overview
- **Customization**: https://help.calendly.com/hc/en-us/articles/360007076513

---

## 📝 CHECKLIST

Before going live:
- [ ] Calendly account created
- [ ] Event type configured (duration, location, questions)
- [ ] URL updated in `Hero.tsx`
- [ ] Tested popup on desktop
- [ ] Tested popup on mobile
- [ ] Added to privacy policy
- [ ] Set up email notifications in Calendly
- [ ] Connected calendar (Google/Outlook)
- [ ] Set availability hours
- [ ] Tested booking end-to-end
- [ ] Set up confirmation emails
- [ ] Added booking link to email signature

---

## ✅ CURRENT STATUS

**Implementation**: ✅ Complete  
**Testing Required**: ⏭️ Update URL & test with your Calendly account  
**Deployment**: ⏭️ Ready to commit & push  

**Next Steps**:
1. Create Calendly account (if not done)
2. Update URL in `Hero.tsx`
3. Test locally
4. Commit & push
5. Test live site

---

**🎉 Your "Book Clinic Demo" button is now a professional, conversion-optimized booking system!**

