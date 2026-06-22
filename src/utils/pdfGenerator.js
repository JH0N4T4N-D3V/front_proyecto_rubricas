import jsPDF from 'jspdf';
import html2canvas from 'html2canvas';

/**
 * Genera un PDF a partir de un elemento HTML
 * @param {string} elementId - ID del elemento HTML a convertir
 * @param {string} fileName - Nombre del archivo PDF
 * @param {string} orientation - Orientación del PDF ('portrait' o 'landscape')
 */
export const generarPDFDesdeHTML = async (elementId, fileName = 'documento.pdf', orientation = 'portrait') => {
  try {
    const elemento = document.getElementById(elementId);
    
    if (!elemento) {
      console.error('Elemento no encontrado');
      return;
    }

    // Crear canvas del elemento
    const canvas = await html2canvas(elemento, {
      scale: 2,
      useCORS: true,
      logging: false,
      backgroundColor: '#ffffff'
    });

    const imgData = canvas.toDataURL('image/png');
    
    // Crear PDF
    const pdf = new jsPDF({
      orientation: orientation,
      unit: 'mm',
      format: 'a4'
    });

    const pdfWidth = pdf.internal.pageSize.getWidth();
    const pdfHeight = pdf.internal.pageSize.getHeight();
    
    const imgWidth = pdfWidth;
    const imgHeight = (canvas.height * pdfWidth) / canvas.width;

    let heightLeft = imgHeight;
    let position = 0;

    // Agregar primera página
    pdf.addImage(imgData, 'PNG', 0, position, imgWidth, imgHeight);
    heightLeft -= pdfHeight;

    // Agregar páginas adicionales si es necesario
    while (heightLeft > 0) {
      position = heightLeft - imgHeight;
      pdf.addPage();
      pdf.addImage(imgData, 'PNG', 0, position, imgWidth, imgHeight);
      heightLeft -= pdfHeight;
    }

    // Descargar PDF
    pdf.save(fileName);
    
    return true;
  } catch (error) {
    console.error('Error al generar PDF:', error);
    return false;
  }
};

/**
 * Genera un PDF de rúbrica con formato personalizado
 */
export const generarPDFRubrica = async (rubrica, config, esCalificada = false, calificaciones = null) => {
  const nombreArchivo = `${config.nombre.replace(/\s+/g, '_')}_${new Date().toLocaleDateString('es-CO').replace(/\//g, '-')}.pdf`;
  
  // Elemento temporal para renderizar
  const elementoId = esCalificada ? 'rubrica-calificada-print' : 'rubrica-preview-print';
  
  return await generarPDFDesdeHTML(elementoId, nombreArchivo, 'landscape');
};

/**
 * Abre la ventana de impresión del navegador
 */
export const imprimirPagina = () => {
  window.print();
};