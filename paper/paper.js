let highestZ = 1;

class Paper {


    holdingpaper = false;

    prevMouseX = 0;
    preMouseY = 0;

    mouseX = 0;
    mouseY = 0;

    init(paper) {
      paper.addEventListener('mousedown', (e) => {
        console.log('mouse is selected the paper element');
      });
      
      document.addEventListener('mousemove', (e) =>{
        console.log('mouse is moving');
      });

      window.addEventListener('mouseup', (e) =>{
        console.log('mouse button is released');
      });
    }
  }
  
  const papers = Array.from(document.querySelectorAll('.paper'));
  
  papers.forEach(paper => {
    const p = new Paper();
    p.init(paper);
  });