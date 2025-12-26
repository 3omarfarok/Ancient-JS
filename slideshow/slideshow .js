var index=0;

displayimages();
function displayimages() {
    let i;
    const images = document.getElementsByClassName("img");
    for ( i =0; i < images.length; i++) {
      images[i] . style.display="none";  
    }
      index++ ;
    if (index>images.length) {
        index=1;
      }
      images[index-1].style.display="block";
      setTimeout(displayimages , 2000 ); 
    }
