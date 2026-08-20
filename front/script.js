//selecionar o formulario para interceptar o evento
const form = document.querySelector('form');

//adicionar ouvinte para o evento enviar (submit)
form.addEventListener('submit', function(event) {
    //impedir o ecarregamento da página
    event.preventDefault();

    //selecionar os elementos do DOM conforme nesssessario
    const nome = document.getElementById('nome').value;
    const email = document.getElementById('email').value;

    //validar os campos do formulário
    //verificar seo e-mail tem o '@'
    //através do metodo indexOf() que retorna -1 caso não encontre o caractere
    if (email.indexOf('@') === -1) {
        //se não ouver o '@', exibir mensagem de erro para o usuário
       window.alert('error: o email não possui @.');
       // tem o @
    } else {
        // mensagem de boas vindas 
        window.alert('seja bem vindo, ' + nome + '! sua inscrição foi realizada com sucesso.');
        //limpa campos
        form.reset();
    }
});
