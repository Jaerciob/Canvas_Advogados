import jsPDF from "jspdf";
import html2canvas from "html2canvas";

export const exportToPdf = async (elementId: string, fileName: string) => {
  try {
    const element = document.getElementById(elementId);
    if (!element) {
      console.error(`Element with id ${elementId} not found`);
      return;
    }

    // Capture HTML element as canvas
    const canvas = await html2canvas(element, {
      scale: 2, // Higher scale for better quality
      logging: false,
      useCORS: true,
      allowTaint: true
    });

    const imgData = canvas.toDataURL('image/png');
    const pdf = new jsPDF({
      orientation: 'portrait',
      unit: 'mm',
      format: 'a4'
    });

    const imgWidth = 210; // A4 width in mm
    const imgHeight = (canvas.height * imgWidth) / canvas.width;

    // Add image to PDF
    pdf.addImage(imgData, 'PNG', 0, 0, imgWidth, imgHeight);

    // If content is larger than one page, add more pages
    if (imgHeight > 297) { // 297mm is A4 height
      const pageCount = Math.ceil(imgHeight / 297);
      
      for (let i = 1; i < pageCount; i++) {
        pdf.addPage();
        pdf.addImage(
          imgData, 
          'PNG', 
          0, 
          -(i * 297), 
          imgWidth, 
          imgHeight
        );
      }
    }

    // Save PDF
    pdf.save(`${fileName}.pdf`);
    return true;
  } catch (error) {
    console.error("Error generating PDF:", error);
    return false;
  }
};
