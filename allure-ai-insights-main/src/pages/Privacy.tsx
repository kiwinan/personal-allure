import { useEffect } from "react";
import Navigation from "@/components/Navigation";
import Footer from "@/components/Footer";

const Privacy = () => {
    useEffect(() => {
        document.title = "Privacy Policy | IrisAthena";
        const metaDescription = document.querySelector('meta[name="description"]');
        if (metaDescription) {
            metaDescription.setAttribute("content", "IrisAthena Privacy Policy - Learn how we collect, use, and protect your personal information. HIPAA and GDPR compliant.");
        }
    }, []);

    return (
        <div className="min-h-screen flex flex-col">
            <Navigation />
            <main className="flex-1 container py-12">
                <h1 className="text-3xl font-bold mb-6">Privacy Policy</h1>
                <div className="prose max-w-none">
                    <p>Last updated: {new Date().toLocaleDateString()}</p>
                    <p>
                        At IrisAthena, we take your privacy seriously. This Privacy Policy explains how we collect, use, and protect your personal information.
                    </p>
                    <h2>1. Information We Collect</h2>
                    <p>
                        We collect information you provide directly to us, such as when you join our waitlist, including your email address and role.
                    </p>
                    <h2>2. How We Use Your Information</h2>
                    <p>
                        We use your information to communicate with you about our products, services, and updates.
                    </p>
                    <h2>3. Data Security</h2>
                    <p>
                        We implement appropriate technical and organizational measures to protect your personal data against unauthorized access or disclosure.
                    </p>
                    <h2>4. Contact Us</h2>
                    <p>
                        If you have any questions about this Privacy Policy, please contact us at drnaela@alluressences.com.
                    </p>
                </div>
            </main>
            <Footer />
        </div>
    );
};

export default Privacy;
