/* Behaviour of the "image-resizer" tool (moved out of the HTML page). */
    function resizeImage() {
      const file = document.getElementById("uploadImage").files[0];
      const width = parseInt(document.getElementById("width").value);
      const height = parseInt(document.getElementById("height").value);
      const reader = new FileReader();
      reader.onload = function(e) {
        const img = new Image();
        img.onload = function() {
          const canvas = document.getElementById("canvas");
          const ctx = canvas.getContext("2d");
          canvas.width = width;
          canvas.height = height;
          ctx.drawImage(img, 0, 0, width, height);
          const link = document.createElement("a");
          link.download = "resized.png";
          link.href = canvas.toDataURL();
          link.click();
        };
        img.src = e.target.result;
      };
      reader.readAsDataURL(file);
    }
  
