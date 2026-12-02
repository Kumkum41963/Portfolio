// import React, { useEffect, useState } from 'react';
// import { Download, Printer, FileText, ExternalLink, Loader2 } from 'lucide-react';
// import { ActionBtn } from '..';
// import { toast } from 'sonner';
// import { usePortfolio } from '@/services/PortfolioContext';

// const RESUME_PATH = '/Resume.pdf';

// const Resume = () => {
//     const { triggerResumeAction } = usePortfolio();
//     const [pdfUrl, setPdfUrl] = useState(RESUME_PATH);
//     const [isPreparing, setIsPreparing] = useState(true);

//     useEffect(() => {
//         const initResume = async () => {
//             setPdfUrl(RESUME_PATH);
//             try {
//                 await triggerResumeAction?.('view');
//             } catch (error) {
//                 console.warn('[Resume View] Analytics tracking skipped:', error?.message);
//             } finally {
//                 setIsPreparing(false);
//             }
//         };
//         initResume();
//     }, [triggerResumeAction]);

//     const handlePrint = async () => {
//         if (!pdfUrl) return;
//         toast.info('Opening print dialog...');

//         try {
//             await triggerResumeAction?.('print');
//         } catch (error) {
//             console.warn('[Resume Print] Analytics tracking skipped:', error?.message);
//         }

//         const iframe = document.createElement('iframe');
//         iframe.style.position = 'fixed';
//         iframe.style.right = '0';
//         iframe.style.bottom = '0';
//         iframe.style.width = '0';
//         iframe.style.height = '0';
//         iframe.style.border = '0';
//         iframe.src = pdfUrl;
//         document.body.appendChild(iframe);

//         iframe.onload = () => {
//             setTimeout(() => {
//                 try {
//                     iframe.contentWindow?.focus();
//                     iframe.contentWindow?.print();
//                 } catch {
//                     window.open(pdfUrl, '_blank', 'noopener,noreferrer');
//                 } finally {
//                     setTimeout(() => {
//                         if (iframe.parentNode) {
//                             document.body.removeChild(iframe);
//                         }
//                     }, 1500);
//                 }
//             }, 250);
//         };
//     };

//     const handleDownload = async () => {
//         if (!pdfUrl) return;
//         toast.success('Downloading Resume...');

//         try {
//             await triggerResumeAction?.('download');
//         } catch (error) {
//             console.warn('[Resume Download] Analytics tracking skipped:', error?.message);
//         }

//         const link = document.createElement('a');
//         link.href = pdfUrl;
//         link.download = 'Kumkum_Resume.pdf';
//         document.body.appendChild(link);
//         link.click();
//         document.body.removeChild(link);
//     };

//     if (isPreparing) {
//         return (
//             <div className="min-h-screen bg-ambient flex flex-col items-center justify-center gap-4">
//                 <Loader2 className="animate-spin text-primary" size={40} />
//                 <p className="text-slate-500 font-mono text-xs uppercase tracking-widest">Initialising Document...</p>
//             </div>
//         );
//     }

//     return (
//         <div className="min-h-screen bg-ambient flex flex-col pt-5 px-6 lg:px-12 text-slate-200">
//             {/* Header Section */}
//             <div className="max-w-[1200px] mx-auto w-full mb-6 flex flex-col md:flex-row justify-between items-end gap-6">
//                 <div>
//                     <h1 className="text-4xl font-display font-bold tracking-tight mb-2">
//                         View <span className="text-primary italic">Resume</span>
//                     </h1>
//                     <p className="text-slate-500 text-sm">Official Document Preview</p>
//                 </div>

//                 <div className="flex items-center gap-4">
//                     {/* Print Button */}
//                     <button
//                         type="button"
//                         onClick={handlePrint}
//                         className="p-4 bg-white/5 hover:bg-white/10 rounded-2xl transition-all border border-white/5 text-slate-400 hover:text-white"
//                         title="Print Resume"
//                         aria-label="Print Resume"
//                     >
//                         <Printer size={20} />
//                     </button>

//                     {/* Download Button */}
//                     <button
//                         type="button"
//                         onClick={handleDownload}
//                         className="flex items-center gap-2 px-6 py-4 bg-primary text-primary-foreground rounded-2xl font-bold transition-all hover:scale-[1.02] shadow-lg shadow-primary/20"
//                     >
//                         <Download size={20} />
//                         <span>Download PDF</span>
//                     </button>
//                 </div>
//             </div>

//             {/* Viewport Section */}
//             <main className="max-w-[1000px] mx-auto w-full flex-1 mb-12">
//                 <div className="h-[78vh] w-full glass rounded-[2rem] border border-white/10 overflow-hidden shadow-2xl bg-black/20">
//                     {pdfUrl ? (
//                         <object
//                             data={`${pdfUrl}#toolbar=0&navpanes=0&scrollbar=0`}
//                             type="application/pdf"
//                             className="w-full h-full"
//                         >
//                             <div className="flex flex-col items-center justify-center h-full text-center p-12">
//                                 <FileText size={48} className="text-slate-700 mb-4" />
//                                 <h3 className="text-xl font-bold mb-2">Mobile Preview</h3>
//                                 <p className="text-slate-500 text-sm mb-6 max-w-xs">
//                                     For the best experience on mobile, please open the document directly.
//                                 </p>
//                                 <ActionBtn onClick={() => window.open(pdfUrl, '_blank', 'noopener,noreferrer')}>
//                                     <ExternalLink size={16} className="mr-2" />
//                                     Open Fullscreen
//                                 </ActionBtn>
//                             </div>
//                         </object>
//                     ) : (
//                         <div className="flex items-center justify-center h-full">
//                             <p className="text-slate-500 italic">Document source not found.</p>
//                         </div>
//                     )}
//                 </div>
//             </main>
//         </div>
//     );
// };

// export default Resume;

import React, { useEffect, useState, useCallback } from 'react';
import { Download, Printer, FileText, ExternalLink, Loader2 } from 'lucide-react';
import { ActionBtn } from '..';
import { toast } from 'sonner';
import { usePortfolio } from '@/services/PortfolioContext';

const RESUME_PATH = `${import.meta.env.BASE_URL || '/'}Resume.pdf`.replace(/\/\//g, '/');

const trackResumeEvent = async (triggerResumeAction, action) => {
    if (typeof triggerResumeAction !== 'function') return;

    try {
        await Promise.race([
            Promise.resolve(triggerResumeAction(action)),
            new Promise((_, reject) =>
                setTimeout(() => reject(new Error('Resume tracking timed out')), 4000)
            ),
        ]);
    } catch (error) {
        console.warn(`[Resume ${action}] Tracking skipped:`, error?.message);
    }
};

const Resume = () => {
    const { triggerResumeAction } = usePortfolio();
    const [pdfUrl] = useState(RESUME_PATH);
    const [isPreparing, setIsPreparing] = useState(true);

    useEffect(() => {
        setIsPreparing(false);
        trackResumeEvent(triggerResumeAction, 'view');
    }, [triggerResumeAction]);

    const handlePrint = useCallback(() => {
        if (!pdfUrl) return;
        toast.info('Opening print dialog...');
        trackResumeEvent(triggerResumeAction, 'print');

        const iframe = document.createElement('iframe');
        iframe.style.position = 'fixed';
        iframe.style.right = '0';
        iframe.style.bottom = '0';
        iframe.style.width = '0';
        iframe.style.height = '0';
        iframe.style.border = '0';
        iframe.src = pdfUrl;
        document.body.appendChild(iframe);

        iframe.onload = () => {
            setTimeout(() => {
                try {
                    iframe.contentWindow?.focus();
                    iframe.contentWindow?.print();
                } catch {
                    window.open(pdfUrl, '_blank', 'noopener,noreferrer');
                } finally {
                    setTimeout(() => {
                        if (iframe.parentNode) {
                            document.body.removeChild(iframe);
                        }
                    }, 1500);
                }
            }, 250);
        };
    }, [pdfUrl, triggerResumeAction]);

    const handleDownload = useCallback(() => {
        if (!pdfUrl) return;
        toast.success('Downloading Resume...');
        trackResumeEvent(triggerResumeAction, 'download');

        const link = document.createElement('a');
        link.href = pdfUrl;
        link.download = 'Kumkum_Resume.pdf';
        document.body.appendChild(link);
        link.click();
        document.body.removeChild(link);
    }, [pdfUrl, triggerResumeAction]);

    if (isPreparing) {
        return (
            <div className="min-h-screen bg-ambient flex flex-col items-center justify-center gap-4">
                <Loader2 className="animate-spin text-primary" size={40} />
                <p className="text-slate-500 font-mono text-xs uppercase tracking-widest">Initialising Document...</p>
            </div>
        );
    }

    return (
        <div className="min-h-screen bg-ambient flex flex-col pt-5 px-6 lg:px-12 text-slate-200">
            {/* Header Section */}
            <div className="max-w-[1200px] mx-auto w-full mb-6 flex flex-col md:flex-row justify-between items-end gap-6">
                <div>
                    <h1 className="text-4xl font-display font-bold tracking-tight mb-2">
                        View <span className="text-primary italic">Resume</span>
                    </h1>
                    <p className="text-slate-500 text-sm">Official Document Preview</p>
                </div>

                <div className="flex items-center gap-4">
                    {/* Print Button */}
                    <button
                        type="button"
                        onClick={handlePrint}
                        className="p-4 bg-white/5 hover:bg-white/10 rounded-2xl transition-all border border-white/5 text-slate-400 hover:text-white"
                        title="Print Resume"
                        aria-label="Print Resume"
                    >
                        <Printer size={20} />
                    </button>

                    {/* Download Button */}
                    <button
                        type="button"
                        onClick={handleDownload}
                        className="flex items-center gap-2 px-6 py-4 bg-primary text-primary-foreground rounded-2xl font-bold transition-all hover:scale-[1.02] shadow-lg shadow-primary/20"
                    >
                        <Download size={20} />
                        <span>Download PDF</span>
                    </button>
                </div>
            </div>

            {/* Viewport Section */}
            <main className="max-w-[1000px] mx-auto w-full flex-1 mb-12">
                <div className="h-[78vh] w-full glass rounded-[2rem] border border-white/10 overflow-hidden shadow-2xl bg-black/20">
                    {pdfUrl ? (
                        <object
                            data={`${pdfUrl}#toolbar=0&navpanes=0&scrollbar=0`}
                            type="application/pdf"
                            className="w-full h-full"
                        >
                            <div className="flex flex-col items-center justify-center h-full text-center p-12">
                                <FileText size={48} className="text-slate-700 mb-4" />
                                <h3 className="text-xl font-bold mb-2">Mobile Preview</h3>
                                <p className="text-slate-500 text-sm mb-6 max-w-xs">
                                    For the best experience on mobile, please open the document directly.
                                </p>
                                <ActionBtn onClick={() => window.open(pdfUrl, '_blank', 'noopener,noreferrer')}>
                                    <ExternalLink size={16} className="mr-2" />
                                    Open Fullscreen
                                </ActionBtn>
                            </div>
                        </object>
                    ) : (
                        <div className="flex items-center justify-center h-full">
                            <p className="text-slate-500 italic">Document source not found.</p>
                        </div>
                    )}
                </div>
            </main>
        </div>
    );
};

export default Resume;