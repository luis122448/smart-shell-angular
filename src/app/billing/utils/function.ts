import {
  ApiResponseArrayBuffer,
  ApiResponseByte,
} from '@billing-models/api-reponse.model';

export function downloadFile(data: ApiResponseByte, fileName: string) {
  if (data.format === 'application/pdf') {
    openPdfFile(data, fileName);
    return;
  }

  if (data.bytes && data.bytes.length > 0) {
    const byteCharacters = atob(data.bytes); // Decodificar el Base64 a bytes
    const byteNumbers = new Array(byteCharacters.length);
    for (let i = 0; i < byteCharacters.length; i++) {
      byteNumbers[i] = byteCharacters.charCodeAt(i);
    }
    const byteArray = new Uint8Array(byteNumbers);
    // Crear un Blob con el tipo MIME correcto
    const blob = new Blob([byteArray], { type: data.format });

    // Crear una URL de objeto para el Blob
    const url = window.URL.createObjectURL(blob);

    // Crear un elemento de anclaje para desencadenar la descarga
    const a = document.createElement('a');
    a.href = url;
    a.download = fileName; // Establecer el nombre de archivo deseado
    document.body.appendChild(a);
    a.click();
    window.URL.revokeObjectURL(url);

    // Eliminar el elemento de anclaje del DOM
    document.body.removeChild(a);
  } else {
    // Los datos están vacíos, puedes mostrar un mensaje o no hacer nada
    console.error('Los datos del archivo están vacíos');
  }
}

export function openPdfFile(data: ApiResponseByte, fileName: string) {
  // Verificar si el archivo es de tipo PDF
  if (data.format === 'application/pdf') {
    // Verificar si data.bytes no está vacío
    if (data.bytes && data.bytes.length > 0) {
      const byteCharacters = atob(data.bytes); // Decodificar el Base64 a bytes
      const byteNumbers = new Array(byteCharacters.length);
      for (let i = 0; i < byteCharacters.length; i++) {
        byteNumbers[i] = byteCharacters.charCodeAt(i);
      }
      const byteArray = new Uint8Array(byteNumbers);
      // Crear un Blob con el tipo MIME correcto
      const blob = new Blob([byteArray], { type: 'application/pdf' });

      // Crear una URL de objeto para el Blob
      const url = window.URL.createObjectURL(blob);

      // Abrir el archivo en una nueva pestaña del navegador
      window.open(url, '_blank');

      // Revocar la URL de objeto después de abrir la pestaña
      window.URL.revokeObjectURL(url);
    } else {
      // Los datos están vacíos, puedes mostrar un mensaje o no hacer nada
      console.error('Los datos del archivo están vacíos');
    }
  } else {
    // El archivo no es un PDF, puedes mostrar un mensaje de error o manejarlo de otra manera
    console.error('El archivo no es un PDF');
  }
}

export function openPdfFileArrayBuffer(
  data: ApiResponseArrayBuffer
): Promise<void> {
  return new Promise((resolve, reject) => {
    try {
      const blob = new Blob([data.arrayBuffer], { type: data.format });
      const url = window.URL.createObjectURL(blob);
      window.open(url, '_blank');
      window.URL.revokeObjectURL(url);
      resolve(); // Resuelve la promesa si todo va bien
    } catch (error) {
      // Rechaza la promesa con el mensaje de error si algo va mal
      reject(error);
    }
  });
}

export function openPdfFileArrayBuffer2(data:ApiResponseArrayBuffer){
  const blob = new Blob([data.arrayBuffer], { type: data.format });
  const url = window.URL.createObjectURL(blob);
  window.open(url, '_blank');
  window.URL.revokeObjectURL(url);
}

export function openPdfFileString(data: ApiResponseByte): Promise<void> {
  return new Promise((resolve, reject) => {
    try {
      const byteCharacters = atob(data.bytes); // Decodificar el Base64 a bytes
      const byteNumbers = new Array(byteCharacters.length);
      for (let i = 0; i < byteCharacters.length; i++) {
        byteNumbers[i] = byteCharacters.charCodeAt(i);
      }
      const byteArray = new Uint8Array(byteNumbers);
      // Crear un Blob con el tipo MIME correcto
      const blob = new Blob([byteArray], { type: data.format });

      // Crear una URL de objeto para el Blob
      const url = window.URL.createObjectURL(blob);

      // Abrir el archivo en una nueva pestaña del navegador
      window.open(url, '_blank');

      // Revocar la URL de objeto después de abrir la pestaña
      window.URL.revokeObjectURL(url);
      resolve(); // Resuelve la promesa si todo va bien
    } catch (error) {
      // Rechaza la promesa con el mensaje de error si algo va mal
      reject(error);
    }
  });
}

// Converts a price-list unit price into the document currency using the document's
// exchange rate (PEN per USD). Returns null when a conversion is needed but no valid
// exchange rate is available.
export function convertPriceToDocumentCurrency(
  price: number,
  listCurrency: string | null | undefined,
  documentCurrency: string | null | undefined,
  exchangeRate: number | string | null | undefined
): number | null {
  const value = Number(price) || 0;
  if (!listCurrency || !documentCurrency || listCurrency === documentCurrency) {
    return value;
  }
  const rate = Number(exchangeRate);
  if (!(rate > 0)) {
    return null;
  }
  if (documentCurrency === 'PEN' && listCurrency === 'USD') {
    return Math.round(value * rate * 100) / 100;
  }
  if (documentCurrency === 'USD' && listCurrency === 'PEN') {
    return Math.round((value / rate) * 100) / 100;
  }
  return value;
}
