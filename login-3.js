const form = document.forms[0];
form.addEventListener("submit", (e) =>{
    e.preventDefault();
    let elements = form.elements;
    console.log(elements[0].value);
    console.log(elements[1].value);
    console.log(elements[2].value);
});