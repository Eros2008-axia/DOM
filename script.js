///trovare un elemento nel dom

// getElementById:
const divOne = document.getElementById('div1');
console.log(divOne);


//getElementsByClassName

const pCollection = document.getElementsByClassName('pippo');
console.log(pCollection);

//getElementsByClassName
const divCollection = document.getElementsByClassName('pluto');
console.log(divCollection);

//getElementsByTagName

const tagCollection = document.getElementsByTagName('p');
console.log(tagCollection);

//querySelector
const firstP = document.querySelector('p');
console.log(firstP);

//querySelectorAll
const allPs = document.querySelectorAll('p');
console.log(allPs);

const allPippo = document.querySelectorAll('.pippo');
console.log(allPippo);


const divOneA = document.querySelector('#div1');
console.log(divOneA);

///LEGGERE IL CONTENUTO

console.log(divOneA.innerText);
console.log(divOneA.textContent);
console.log(divOneA.innerHTML);
console.log(divOneA.outerHTML);
console.log(divOneA.children);


//SCRIVERE IL CONTENUTO

const newP = document.createElement('p');
divOneA.appendChild(newP);


const node = document.createTextNode('quarto');
newP.appendChild(node);

//

newP.innerHTML = 'quarto paragrafo'
newP.innerHTML = '<strong quarto paragrafo>'

//es

const student1 = { name: 'alexander', surname: 'macias', age: 25, gender: 'male' };

const student2 = { name: 'evelyn', surname: 'medina', age: undefined, gender: 'Female' };

const emptyDiv = document.getElementById('empty-div');


const htmlString = `<div class="card">
  <p>nome: ${student1.name}</p>
  <p>cognome: ${student1.surname}</p>
  <p>eta: ${student1.age}</p>
  <p>genere: ${student1.gender}</p>
</div>`
console.log(htmlString);
emptyDiv.innerHTML += htmlString;

const htmlString2 = `<div class="card">
  <p>nome: ${student2.name}</p>
  <p>cognome: ${student2.surname}</p>
  <p>eta: ${student2.age}</p>
  <p>genere: ${student2.gender}</p>
</div>`
console.log(htmlString2);
emptyDiv.innerHTML += htmlString2;



//AGGIUNGERE CLASSI 

const card = document.getElementById('first-card');
