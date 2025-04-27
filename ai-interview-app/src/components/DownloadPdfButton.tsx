import React from 'react';
import html2canvas from 'html2canvas';
import { jsPDF } from 'jspdf';

interface DownloadHTMLAsPDFProps {
  htmlContent: string;
}

const DownloadHTMLAsPDF: React.FC<DownloadHTMLAsPDFProps> = ({ htmlContent }) => {
  const downloadPdf = async () => {
    const element: HTMLDivElement = document.createElement('div');
    element.innerHTML = htmlContent;
    document.body.appendChild(element); // Append to the DOM to render styles

    try {
      const canvas: HTMLCanvasElement = await html2canvas(element, {
        scale: window.devicePixelRatio, // Increase resolution for better quality
      });
      const imgData: string = canvas.toDataURL('image/png');
      const pdf: jsPDF = new jsPDF('p', 'mm', 'a4');
      const imgWidth: number = pdf.internal.pageSize.getWidth();
      const imgHeight: number = (canvas.height * imgWidth) / canvas.width;
      pdf.addImage(imgData, 'PNG', 0, 0, imgWidth, imgHeight);
      pdf.save('downloaded.pdf');
    } catch (error) {
      console.error('Error converting HTML to canvas:', error);
    } finally {
      if (document.body.contains(element)) { // Check if element is still in the DOM
        document.body.removeChild(element); // Clean up the temporary element
      }
    }
  };

  return (
    <div>
      <button onClick={downloadPdf}>Download HTML as PDF (html2canvas + jsPDF)</button>
    </div>
  );
};

export default DownloadHTMLAsPDF;