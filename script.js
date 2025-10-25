// Akses Element DOM menggunakan id
const elementNode = document.getElementById("judul");
const textNode = elementNode.textContent;
console.log(textNode);
console.log(elementNode.nodeType);

//getElementsByClassName()
const elements = document.getElementsByClassName("p1")[0];
console.log(elements);

//query selector ()
const elementQS = document.querySelector(".a p");
console.log(elementQS);

//innerHTML
elementNode.innerHTML="<em> Hallo dinusian </em>"

//textnode
elementNode.innerHTML="<em> Hallo dinusian </em>"

//value
constinputElement = document.getElementById("nama");
