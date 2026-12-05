/* Behaviour of the "qr-code-generator" tool (moved out of the HTML page). */
    function generateQR() {
      document.getElementById("qrcode").innerHTML = "";
      new QRCode(document.getElementById("qrcode"), document.getElementById("qrInput").value);
    }
  
