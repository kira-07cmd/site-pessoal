const botao= document.querySelector("#copiar-email");
const email= document.querySelector(".email").textContent;

function copiarEmail() {
  navigator.clipboard.writeText(email);
  botao.textContent = "Copiado!";

    setTimeout (function ( ) { 
        botao.textContent = "Copiar"
    }, 2000);
}
botao.addEventListener("click", copiarEmail);

// aula 2: objetos// 

const projetos = { 
 nome:"Prolink",
 Tecnologia: "React e Typescript",
 link:"https://github.com/kira-07cmd/prolink-platform",

}

console.log(projetos.nome); 

// array //

const projetos = [
  { nome: "prolink", tecnologias:"React e Typescript",},
  { nome: "void", tecnologias:"Rust e python",},
]

projetos.length;
projetos[0].nome;