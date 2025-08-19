let qr;
function generateQR() {
  let qrText = document.getElementById("qrText").value.trim();
  let qrContainer = document.getElementById("qrcode");
  qrContainer.innerHTML = ""; // clear old QR
  if (qrText === "") {
    alert("Please enter text or URL!");
    return;
  }
  qr = new QRCode(qrContainer, {
    text: qrText,
    width: 300,
    height: 300,
  });
}