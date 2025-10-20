function validarLogin(event) {
    event.preventDefault()

    const usuarioValido = "admin"
    const senhaValida = "123456"

    const usuarioInput = document.getElementById("usuario")
    const senhaInput = document.getElementById("password")
    const mensagemErro = document.getElementById("mensagem-erro")
    mensagemErro.textContent = ""

    const usuario = usuarioInput.value
    const senha = senhaInput.value

    if(usuario===usuarioValido && senha===senhaValida) {
        alert("Login realizado com sucesso! Redirecionando...")
        window.location.href='cadastro.html'
    } else{
        mensagemErro.textContent = "Credenciais Inválidas"
        usuarioInput.focus()
        usuarioInput.value = ""
        senhaInput.value = ""
    }
    
       
  

    
}


function salvarCadastro(event) {
    //Evitar o envio padrão do formulário
    event.preventDefault()

    //Coletar os dados do formulário
    const nome = document.getElementById("nome").value
    const email = document.getElementById("email").value
    const datanasc = document.getElementById("datanasc").value
    const escolaridade = document.getElementById("escolaridade").value
    const genero = document.querySelector("input[name='genero']:checked")?.value
    const habilidadeSelecionadas = document.querySelectorAll("input[name='habilidade']:checked")

    const habilidade = Array.from(habilidadeSelecionadas).map(x => x.value)

    //Criar o meu objeto
    const usuario = {
        nome,
        email,
        datanasc,
        escolaridade,
        genero,
        habilidade
    }

    //Armazenar em LocalStorage os dados do Cadastro
    localStorage.setItem("usuarioCadastro", JSON.stringify(usuario))
    alert("Cadastro Efetuado com sucesso!")
    console.log(usuario);
    


}