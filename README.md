# Personal Allure - Advanced Facial & Dental Analysis

![Personal Allure Banner](/public/og-image.png)

Personal Allure is a cutting-edge platform delivering clinically validated facial and dental analysis using advanced AI. Designed for both professionals and patients, it provides instant, high-precision insights directly from your browser.

> **Note:** This is a visual variant of AllureAI with a warmer, softer color palette.

## 🚀 Features

### For Patients
- **Instant Facial Analysis**: Get a detailed breakdown of facial symmetry, thirds/fifths, and skin health.
- **Video Insights**: Analyze smile dynamics and facial expressions in real-time.
- **Secure Results**: Your data is encrypted and processed with privacy-first standards.

### For Professionals
- **3D Volumetric Analysis**: Upload OBJ/STL files for comprehensive volumetric measurements.
- **Clinical Dashboard**: Track patient progress and generate professional PDF reports.
- **White-label Options**: (Enterprise) Customize the platform for your clinic.

## 🛠️ Tech Stack

- **Frontend**: React 18, Vite, TypeScript
- **Styling**: Tailwind CSS, Shadcn UI
- **Animations**: Framer Motion, Lucide React
- **Payments**: Tap Payments (goSell SDK)
- **State Management**: TanStack Query

## 📦 Installation

1.  **Clone the repository**:
    ```bash
    git clone https://github.com/your-username/allure-ai-insights.git
    ```

2.  **Install dependencies**:
    ```bash
    npm install
    ```

3.  **Configure Environment**:
    Create a `.env` file in the root directory:
    ```env
    VITE_TAP_PUBLIC_KEY=pk_test_xxxxxx
    ```

4.  **Start the development server**:
    ```bash
    npm run dev
    ```

## 💳 Payment Integration

This project uses **Tap Payments** for processing transactions.
- **Simulation Mode**: The current setup includes a simulation mode for testing the UI flow.
- **Live Mode**: To go live, update the `TapPaymentForm.tsx` with your production keys and ensure your backend is configured to handle the `charge` webhooks.

## 📄 License

This project is licensed under the MIT License - see the [LICENSE](LICENSE) file for details.

---
*Built with ❤️ by the AllureAI Team*
