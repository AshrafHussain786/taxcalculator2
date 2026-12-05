/* Behaviour of the "jpg-to-pdf" tool (moved out of the HTML page). */
const { jsPDF } = window.jspdf;
const imageInput = document.getElementById('imageInput');
const previewDiv = document.getElementById('preview');

imageInput.addEventListener('change', () => {
  const files = Array.from(imageInput.files);
  previewDiv.innerHTML = files.length
    ? '<strong>Selected images:</strong><ul>' + files.map(f => '<li>' + f.name + '</li>').join('') + '</ul>'
    : '';
});

document.getElementById('convertBtn').addEventListener('click', async () => {
  const files = Array.from(imageInput.files);
  if (!files.length) {
    alert('Please select at least one JPG image.');
    return;
  }
  const pdf = new jsPDF({orientation:'p',unit:'pt',format:'a4'});
  for (let i=0;i<files.length;i++){
    const file = files[i];
    if (!file.type.startsWith('image/')) continue;
    const imgData = await readFileAsDataURL(file);
    const img = await loadImage(imgData);
    const pageWidth = pdf.internal.pageSize.getWidth();
    const pageHeight = pdf.internal.pageSize.getHeight();
    const ratio = Math.min(pageWidth/img.width, pageHeight/img.height);
    const imgWidth = img.width * ratio;
    const imgHeight = img.height * ratio;
    const x = (pageWidth - imgWidth)/2;
    const y = (pageHeight - imgHeight)/2;
    if (i>0) pdf.addPage();
    pdf.addImage(imgData, 'JPEG', x, y, imgWidth, imgHeight);
  }
  pdf.save('images.pdf');
});

function readFileAsDataURL(file){
  return new Promise((resolve,reject)=>{
    const reader = new FileReader();
    reader.onload = () => resolve(reader.result);
    reader.onerror = reject;
    reader.readAsDataURL(file);
  });
}

function loadImage(src){
  return new Promise((resolve,reject)=>{
    const img = new Image();
    img.onload = () => resolve(img);
    img.onerror = reject;
    img.src = src;
  });
}
