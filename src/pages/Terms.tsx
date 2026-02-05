import { useEffect } from "react";
import Navigation from "@/components/Navigation";
import Footer from "@/components/Footer";

const Terms = () => {
    useEffect(() => {
        document.title = "Terms of Use | IrisAthena";
        const metaDescription = document.querySelector('meta[name="description"]');
        if (metaDescription) {
            metaDescription.setAttribute("content", "IrisAthena Terms of Use - Read our terms and conditions for using the clinical-grade AI facial analysis platform.");
        }
    }, []);

    return (
        <div className="min-h-screen flex flex-col">
            <Navigation />
            <main className="flex-1 container py-12">
                <h1 className="text-3xl font-bold mb-6">Terms of Use</h1>
                <div className="prose max-w-none">
                    <p>Last updated: {new Date().toLocaleDateString()}</p>
                    <p>
                        Please read these Terms of Use carefully before using the IrisAthena platform.
                    </p>
                    <h2>1. Acceptance of Terms</h2>
                    <p>
                        By accessing or using our service, you agree to be bound by these Terms. If you disagree with any part of the terms, you may not access the service.
                    </p>
                    <h2>2. Use License</h2>
                    <p>
                        Permission is granted to temporarily access the materials (information or software) on IrisAthena's website for personal, non-commercial transitory viewing only.
                    </p>
                    <h2>3. Disclaimer</h2>
                    <p>
                        The materials on IrisAthena's website are provided on an 'as is' basis. IrisAthena makes no warranties, expressed or implied, and hereby disclaims and negates all other warranties including, without limitation, implied warranties or conditions of merchantability, fitness for a particular purpose, or non-infringement of intellectual property or other violation of rights.
                    </p>
                    <h2>4. Limitations</h2>
                    <p>
                        In no event shall IrisAthena or its suppliers be liable for any damages (including, without limitation, damages for loss of data or profit, or due to business interruption) arising out of the use or inability to use the materials on IrisAthena's website.
                    </p>
                </div>
            </main>
            <Footer />
        </div>
    );
};

export default Terms;
