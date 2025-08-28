
document.addEventListener('DOMContentLoaded', function() {

    //Armazeno os inputs(valores) em constantes
    const form = document.getElementById("formulario");
    const nomeInput = document.getElementById("nome");
    const cpfInput = document.getElementById("cpf");
    const loginInput = document.getElementById("login");
    const emailInput = document.getElementById("email");
    const senhaInput = document.getElementById("senha");
    const confirmarSenhaInput = document.getElementById("csenha");
    const salarioInput = document.getElementById("salario");
    const numeroDependentesInput = document.getElementById("nd");

    const btnCadastrar = document.getElementById("btnCadastrar");

    btnCadastrar.addEventListener("click", coletarInfos);
    btnLimpar.addEventListener("click", funcBotaoLimpar);

    //chamo as funções para validar os campos, quando o campo for selecionado e digitado
    nomeInput.addEventListener("input",validarNome); // qnd for o campo for digitado, chamará a função
    loginInput.addEventListener("input",validarLogin);
    cpfInput.addEventListener("input",validarCpf);
    emailInput.addEventListener("input",validarEmail);
    senhaInput.addEventListener("input",validarSenha);
    salarioInput.addEventListener("input",validarSalario);
    numeroDependentesInput.addEventListener("input",validarNd)

    //função para validar se tem algum campo vazio ou invalido, se sim o campo invalido vai ser selecionado e se der tudo certo o formulario é resetado
    function coletarInfos(){
        
        validarNome();
        validarLogin();
        validarCpf();
        validarEmail();
        validarSenha();
        validarConfirmarSenha();
        validarSalario();
        validarNd();

        const primeiroCampoInvalido = document.querySelector('.is-invalid');

        if(primeiroCampoInvalido){
            alert("Por favor, corrija o(s) campo(s) inválido(s) ou vazio(s)");

            primeiroCampoInvalido.focus();

            return
        }


        const nome = document.getElementById("nome").value.trim();
        const cpf = document.getElementById("cpf").value.trim();
        const login = document.getElementById("login").value.trim();
        const email = document.getElementById("email").value.trim();
        const senha = document.getElementById("senha").value.trim();
        const confirmarSenha = document.getElementById("csenha").value.trim();
        const salario = document.getElementById("salario").value.trim();
        const numeroDependentes = document.getElementById("nd").value.trim();

        if(!nome || !cpf || !login || !email || !senha || !confirmarSenha || !salario || !numeroDependentes){
            alert("Por favor, preencha todos os campos.");
            return;
        }
    
        alert("Usuário cadastrado com sucesso");
        form.reset();
        
         
    }

    // funções de validão, inclui a logica de validação e a interação dos inputs de acordo com o resultado
    function validarNome(){
        const feedbackNome = document.getElementById("feedbackNome");
        const nomeValor = nomeInput.value.trim()   ;

        nomeInput.classList.remove('is-valid', 'is-invalid');
        feedbackNome.textContent = '';

        if(nomeValor.length >= 3 && nomeValor !== ""){
            nomeInput.classList.add('is-valid');
            feedbackNome.textContent = 'Nome válido'
        }
        else {
            nomeInput.classList.add('is-invalid');
            feedbackNome.textContent = 'O nome precisa ter no mínimo 3 caracteres'
        }
    }

    function validarCpf(){
        const feedbackCpf = document.getElementById("feedbackCpf");
        const cpfValor = cpfInput.value.trim();
        const regexCpf = /^\d{3}\.\d{3}\.\d{3}-\d{2}$/;

        cpfInput.classList.remove('is-valid', 'is-invalid');
        feedbackCpf.textContent = '';

        if(regexCpf.test(cpfValor)){
            cpfInput.classList.add('is-valid');
            feedbackCpf.textContent = 'CPF válido';
        }
        else{
            cpfInput.classList.add("is-invalid");
            feedbackCpf.textContent = 'CPF inválido(coloque . e -)';
        }
        
    }

    function validarLogin(){
        const feedbackLogin = document.getElementById("feedbackLogin");
        const loginValor = loginInput.value.trim();
        const regexLogin = /^[A-Za-z0-9._-]{4,}$/;

        loginInput.classList.remove('is-valid', 'is-invalid');
        feedbackLogin.textContent = '';

        if(regexLogin.test(loginValor) && loginValor.length >= 4){
            loginInput.classList.add('is-valid');
            feedbackLogin.textContent = 'Login válido'
        }
        else {
            loginInput.classList.add('is-invalid');
            feedbackLogin.textContent = 'Login inválido'
        }
    }

    function validarEmail(){
        const feedbackEmail = document.getElementById("feedbackEmail");
        const emailValor = emailInput.value.trim();
        const regexEmail = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

        emailInput.classList.remove('is-valid', 'is-invalid');
        feedbackEmail.textContent = '';

        if(regexEmail.test(emailValor) && emailValor.length > 3){
            emailInput.classList.add('is-valid');
            feedbackEmail.textContent = 'Email válido'
        }
        else {
            emailInput.classList.add('is-invalid');
            feedbackEmail.textContent = 'Email inválido'
        }
    }

    function validarSenha(){
        const feedbackSenha = document.getElementById("feedbackSenha");
        const senhaValor = senhaInput.value.trim();
        const regexSenha = /^(?=.*[A-Za-z])(?=.*\d).{8,}$/;

        senhaInput.classList.remove('is-valid', 'is-invalid');
        feedbackSenha.textContent = '';

        if(regexSenha.test(senhaValor) && senhaValor.length >= 8){
            senhaInput.classList.add('is-valid');
            feedbackSenha.textContent = 'Senha válida'
        }
        else {
            senhaInput.classList.add('is-invalid');
            feedbackSenha.textContent = 'Senha inválida(deve contar letra e número)'
        }
        
        
    }

    confirmarSenhaInput.addEventListener("input",validarConfirmarSenha);

    function validarConfirmarSenha(){
        const feedbackConfirmarSenha = document.getElementById("feedbackConfirmarSenha");
        const confirmarSenhaValor = confirmarSenhaInput.value.trim();

        confirmarSenhaInput.classList.remove('is-valid', 'is-invalid');
        feedbackConfirmarSenha.textContent = '';

        if(confirmarSenhaValor === senhaInput.value.trim() && confirmarSenhaValor.length >= 8){
            confirmarSenhaInput.classList.add('is-valid');
            feedbackConfirmarSenha.textContent = 'As senhas coincidem'
        }
        else {
            confirmarSenhaInput.classList.add('is-invalid');
            feedbackConfirmarSenha.textContent = 'As senhas não coincidem'
        }
    }

    function validarSalario(){
        const feedbackSalario = document.getElementById("feedbackSalario");
        const salarioValor = salarioInput.value.trim();

        salarioInput.classList.remove('is-valid', 'is-invalid');
        feedbackSalario.textContent = '';

        if(salarioValor >= 0 && salarioValor !== ""){
            salarioInput.classList.add('is-valid');
            feedbackSalario.textContent = "Salário válido"
        }
        else{
            salarioInput.classList.add('is-invalid');
            feedbackSalario.textContent = "Salário inválido"
        }
    }

    function validarNd(){
        const feedbackValidarNd = document.getElementById("feedbackNd");
        const ndValor = numeroDependentesInput.value.trim();

        numeroDependentesInput.classList.remove('is-valid', 'is-invalid');
        feedbackValidarNd.textContent = '';

        if(ndValor >= 0 && ndValor !== ""){
            numeroDependentesInput.classList.add('is-valid');
            feedbackValidarNd.textContent = "Campo válido"
        }
        else{
            numeroDependentesInput.classList.add('is-invalid');
            feedbackValidarNd.textContent = "Campo inválido"
        }

        calcularIR();
    }

    //função com o calculo para exibir o IR
    function calcularIR(){
        const iR = document.getElementById('ir');

        let base = parseFloat(salarioInput.value) - (parseFloat(numeroDependentesInput.value) * 200);

        if(base <= 2000.0){
            iR.value = 0.00;
        }
        else if(base > 2000.0 && base <= 3000.0){
            iR.value = base * 0.075;
        }
        else if(base > 3000.0 && base <= 4500.0){
            iR.value = base * 0.15;
        }
        else if(base > 4500.0 && base <= 6000.0){
            iR.value = base * 0.225;
        }
        else if(base > 6000.0){
            iR.value = base * 0.275
        }
    }

    //função para limpar as cores do campo e o campo
    function funcBotaoLimpar(){
        document.querySelectorAll('.is-valid , .is-invalid').forEach(function(i){
            i.classList.remove('is-valid', 'is-invalid');
        });
        document.querySelectorAll('.feedback').forEach(function(i){
            i.textContent = '';
            
        });

    }

    document.querySelectorAll('.toggle-pass').forEach(button => {
        button.addEventListener('click', () => {
            const targetId = button.dataset.target;
            const passInput = document.getElementById(targetId);

            if(passInput.type == 'password'){
                passInput.type = 'text';
                button.textContent = '🔒';
                
            }
            else{
                passInput.type = 'password';
                button.textContent = '🔓';
            }
        });


    });

    





    
});