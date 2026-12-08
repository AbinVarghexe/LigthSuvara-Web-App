import { createRoot } from 'react-dom/client';
import jsPDF from 'jspdf';
import html2canvas from 'html2canvas';
import {
    ObserverDutyOrderPdfTemplate,
    ObserverAdminPdfTemplate,
    ObserverSubmissionReportPdfTemplate,
    ObserverVicarPdfTemplate
} from '../../../pages/reports/templates/ObserverIndividualPdfTemplates';
import logoUrl from '../../../assets/Logo.png';
import reportLogoUrl from '../../../assets/reportlogo.jpg';
import directorSignatureUrl from '../../../assets/director_signature.png';

// Helper to convert image URL to Base64
async function fetchImageAsBase64(url: string): Promise<string> {
    const blobToBase64 = (blob: Blob): Promise<string> => {
        return new Promise((resolve, reject) => {
            const reader = new FileReader();
            reader.onloadend = () => resolve(reader.result as string);
            reader.onerror = reject;
            reader.readAsDataURL(blob);
        });
    };

    try {
        // Attempt 1: Standard CORS fetch which works locally but fails on Vercel sometimes
        const response = await fetch(url, { mode: 'cors' });
        if (!response.ok) throw new Error("Network response was not ok");
        const blob = await response.blob();
        return await blobToBase64(blob);
    } catch (error) {
        console.warn("Direct CORS fetch failed. Attempting URL rewrite for Firebase...", url);
        try {
            // Attempt 2: Firebase Storage URLs can sometimes be fetched without strict CORS 
            // by appending a random token or bypassing the proxy if it's public.
            // Alternatively, try a different reliable proxy just for production.
            const proxyUrl = `https://images.weserv.nl/?url=${encodeURIComponent(url)}&output=jpg`;
            const proxyResponse = await fetch(proxyUrl);
            if (!proxyResponse.ok) throw new Error(`Proxy fallback failed: ${proxyResponse.statusText}`);
            const proxyBlob = await proxyResponse.blob();
            return await blobToBase64(proxyBlob);
        } catch (proxyError) {
            console.error("Failed to fetch image for PDF via weserv proxy:", url, proxyError);

            // Final attempt: cross-origin fallback proxy
            try {
                const proxyUrl2 = `https://corsproxy.io/?${encodeURIComponent(url)}`;
                const proxyRes = await fetch(proxyUrl2);
                const proxyBlob2 = await proxyRes.blob();
                return await blobToBase64(proxyBlob2);
            } catch (e) {
                console.error("All image fetch attempts failed.");
                return "";
            }
        }
    }
}

export const IndividualObserverPdfService = {
    generateDutyOrderPdf: async (assignment: any, eventDate: string | null) => {
        const wrapper = document.createElement('div');
        wrapper.style.position = 'absolute';
        wrapper.style.left = '-9999px';
        wrapper.style.top = '-9999px';
        document.body.appendChild(wrapper);

        try {
            const [logoBase64, signatureBase64] = await Promise.all([
                fetchImageAsBase64(reportLogoUrl),
                fetchImageAsBase64(directorSignatureUrl),
            ]);

            const root = createRoot(wrapper);
            await new Promise<void>((resolve) => {
                root.render(
                    <div id="observer-duty-order-pdf-container">
                        <ObserverDutyOrderPdfTemplate
                            assignment={assignment}
                            logoBase64={logoBase64}
                            signatureBase64={signatureBase64}
                            eventDate={eventDate}
                        />
                    </div>
                );
                // Wait for render
                setTimeout(resolve, 500);
            });

            const element = document.getElementById('observer-duty-order-pdf-container');
            if (!element) throw new Error('PDF container not found');

            const canvas = await html2canvas(element, {
                scale: 4,
                useCORS: true,
                logging: false,
                windowWidth: 640,
                backgroundColor: '#ffffff'
            });

            const imgData = canvas.toDataURL('image/jpeg', 1.0);
            const pdf = new jsPDF({
                orientation: 'portrait',
                unit: 'mm',
                format: 'a4'
            });

            const margin = 8;
            const pdfWidth = pdf.internal.pageSize.getWidth();
            const pdfHeight = pdf.internal.pageSize.getHeight();
            const maxHeight = pdfHeight - (margin * 2);
            let effectiveWidth = pdfWidth - (margin * 2);
            let imgHeight = (canvas.height * effectiveWidth) / canvas.width;

            if (imgHeight > maxHeight) {
                const ratio = maxHeight / imgHeight;
                imgHeight = maxHeight;
                effectiveWidth = effectiveWidth * ratio;
            }
            const xOffset = (pdfWidth - effectiveWidth) / 2;

            pdf.addImage(imgData, 'JPEG', xOffset, margin, effectiveWidth, imgHeight);
            pdf.save(`Observer_Duty_Order_${assignment.teacherName.replace(/\s+/g, '_')}.pdf`);

        } catch (error) {
            console.error('Duty Order PDF failure:', error);
            throw error;
        } finally {
            try { document.body.removeChild(wrapper); } catch (e) { /* ignore */ }
        }
    },

    generateAdminReportPdf: async (assignment: any, eventDate: string | null) => {
        const wrapper = document.createElement('div');
        wrapper.style.position = 'absolute';
        wrapper.style.left = '-9999px';
        wrapper.style.top = '-9999px';
        document.body.appendChild(wrapper);

        try {
            const logoBase64 = await fetchImageAsBase64(logoUrl);

            const root = createRoot(wrapper);
            await new Promise<void>((resolve) => {
                root.render(
                    <div id="observer-admin-pdf-container">
                        <ObserverAdminPdfTemplate
                            assignment={assignment}
                            logoBase64={logoBase64}
                            eventDate={eventDate}
                        />
                    </div>
                );
                setTimeout(resolve, 500);
            });

            const element = document.getElementById('observer-admin-pdf-container');
            if (!element) throw new Error('PDF container not found');

            const canvas = await html2canvas(element, {
                scale: 4,
                useCORS: true,
                logging: false,
                windowWidth: 640,
                backgroundColor: '#ffffff'
            });

            const imgData = canvas.toDataURL('image/jpeg', 1.0);
            const pdf = new jsPDF({
                orientation: 'portrait',
                unit: 'mm',
                format: 'a4'
            });

            const margin = 10;
            const pdfWidth = pdf.internal.pageSize.getWidth();
            const effectiveWidth = pdfWidth - (margin * 2);
            const imgHeight = (canvas.height * effectiveWidth) / canvas.width;

            pdf.addImage(imgData, 'JPEG', margin, margin, effectiveWidth, imgHeight);
            pdf.save(`Observer_Admin_Record_${assignment.teacherName.replace(/\\s+/g, '_')}.pdf`);

        } catch (error) {
            console.error('Admin Record PDF failure:', error);
            throw error;
        } finally {
            try { document.body.removeChild(wrapper); } catch (e) { /* ignore */ }
        }
    },

    generateObserverReportPdf: async (assignment: any) => {
        const wrapper = document.createElement('div');
        wrapper.style.position = 'absolute';
        wrapper.style.left = '-9999px';
        wrapper.style.top = '-9999px';
        document.body.appendChild(wrapper);

        try {
            const logoBase64 = await fetchImageAsBase64(logoUrl);

            const root = createRoot(wrapper);
            await new Promise<void>((resolve) => {
                root.render(
                    <div id="observer-submission-pdf-container">
                        <ObserverSubmissionReportPdfTemplate
                            assignment={assignment}
                            logoBase64={logoBase64}
                        />
                    </div>
                );
                setTimeout(resolve, 500);
            });

            const element = document.getElementById('observer-submission-pdf-container');
            if (!element) throw new Error('PDF container not found');

            const canvas = await html2canvas(element, {
                scale: 4,
                useCORS: true,
                logging: false,
                windowWidth: 640,
                backgroundColor: '#ffffff'
            });

            const imgData = canvas.toDataURL('image/jpeg', 1.0);
            const pdf = new jsPDF({
                orientation: 'portrait',
                unit: 'mm',
                format: 'a4'
            });

            const margin = 10;
            const pdfWidth = pdf.internal.pageSize.getWidth();
            const effectiveWidth = pdfWidth - (margin * 2);
            const imgHeight = (canvas.height * effectiveWidth) / canvas.width;

            pdf.addImage(imgData, 'JPEG', margin, margin, effectiveWidth, imgHeight);
            pdf.save(`Observer_Submission_Report_${assignment.teacherName.replace(/\s+/g, '_')}.pdf`);

        } catch (error) {
            console.error('Observer Report PDF failure:', error);
            throw error;
        } finally {
            try { document.body.removeChild(wrapper); } catch (e) { /* ignore */ }
        }
    },

    generateVicarLetterPdf: async (params: {
        parishName: string;
        forane?: string;
        incomingAssignment?: any | null;
        incomingAssignments?: any[];
        outgoingAssignments: any[];
        eventDate: string | null;
    }) => {
        const wrapper = document.createElement('div');
        wrapper.style.position = 'absolute';
        wrapper.style.left = '-9999px';
        wrapper.style.top = '-9999px';
        document.body.appendChild(wrapper);

        try {
            const [logoBase64, signatureBase64] = await Promise.all([
                fetchImageAsBase64(reportLogoUrl),
                fetchImageAsBase64(directorSignatureUrl),
            ]);

            const root = createRoot(wrapper);
            await new Promise<void>((resolve) => {
                root.render(
                    <div id="observer-vicar-pdf-container">
                        <ObserverVicarPdfTemplate
                            parishName={params.parishName}
                            forane={params.forane}
                            incomingAssignment={params.incomingAssignment}
                            incomingAssignments={params.incomingAssignments}
                            outgoingAssignments={params.outgoingAssignments}
                            logoBase64={logoBase64}
                            signatureBase64={signatureBase64}
                            eventDate={params.eventDate}
                        />
                    </div>
                );
                setTimeout(resolve, 500);
            });

            const element = document.getElementById('observer-vicar-pdf-container');
            if (!element) throw new Error('PDF container not found');

            const canvas = await html2canvas(element, {
                scale: 4,
                useCORS: true,
                logging: false,
                windowWidth: 640,
                backgroundColor: '#ffffff'
            });

            const imgData = canvas.toDataURL('image/jpeg', 1.0);
            const pdf = new jsPDF({
                orientation: 'portrait',
                unit: 'mm',
                format: 'a4'
            });

            const margin = 8;
            const pdfWidth = pdf.internal.pageSize.getWidth();
            const pdfHeight = pdf.internal.pageSize.getHeight();
            const maxHeight = pdfHeight - (margin * 2);
            let effectiveWidth = pdfWidth - (margin * 2);
            let imgHeight = (canvas.height * effectiveWidth) / canvas.width;

            if (imgHeight > maxHeight) {
                const ratio = maxHeight / imgHeight;
                imgHeight = maxHeight;
                effectiveWidth = effectiveWidth * ratio;
            }
            const xOffset = (pdfWidth - effectiveWidth) / 2;

            pdf.addImage(imgData, 'JPEG', xOffset, margin, effectiveWidth, imgHeight);
            pdf.save(`Vicar_Letter_${params.parishName.replace(/\s+/g, '_')}.pdf`);
        } catch (error) {
            console.error('Vicar Letter PDF failure:', error);
            throw error;
        } finally {
            try { document.body.removeChild(wrapper); } catch (e) { /* ignore */ }
        }
    }
};
