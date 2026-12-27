// Popup blockers only allow window.open() during the user's click. The PDF arrives
// asynchronously, so open a blank tab synchronously on the click and point it to the
// PDF when the response is ready (or close it on error).

export function openPendingPdfWindow(): Window | null {
  const pdfWindow = window.open('', '_blank');
  if (pdfWindow) {
    try {
      pdfWindow.document.title = 'Loading...';
      pdfWindow.document.body.textContent = 'Loading document...';
    } catch {
      // ignore: the window may not be scriptable
    }
  }
  return pdfWindow;
}

export function closePendingPdfWindow(pdfWindow: Window | null): void {
  if (pdfWindow && !pdfWindow.closed) {
    pdfWindow.close();
  }
}

export function showPdfInWindow(
  pdfWindow: Window | null,
  base64Data: string,
  fileName: string = 'document.pdf'
): void {
  const byteCharacters = atob(base64Data);
  const byteArray = new Uint8Array(byteCharacters.length);
  for (let i = 0; i < byteCharacters.length; i++) {
    byteArray[i] = byteCharacters.charCodeAt(i);
  }
  const file = new Blob([byteArray], { type: 'application/pdf' });
  const fileURL = URL.createObjectURL(file);
  if (pdfWindow && !pdfWindow.closed) {
    pdfWindow.location.href = fileURL;
    return;
  }
  // Popup blocked: fall back to a download
  const a = document.createElement('a');
  a.href = fileURL;
  a.download = fileName;
  document.body.appendChild(a);
  a.click();
  document.body.removeChild(a);
}
