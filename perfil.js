// FOTO DE PERFIL
const uploadFoto = document.getElementById('uploadFoto');
const avatarImagem = document.getElementById('avatarImagem');

uploadFoto.addEventListener('change', function () {
    const arquivo = this.files[0];

    if (!arquivo) return;

    // Validação de tipo
    const tiposPermitidos = ['image/jpeg', 'image/png', 'image/jpg'];
    if (!tiposPermitidos.includes(arquivo.type)) {
        alert('Formato inválido. Use JPG, JPEG ou PNG.');
        this.value = '';
        return;
    }

    // Validação de tamanho (2MB)
    if (arquivo.size > 2 * 1024 * 1024) {
        alert('A imagem deve ter no máximo 2MB.');
        this.value = '';
        return;
    }

    // Preview da imagem
    const leitor = new FileReader();
    leitor.onload = function (evento) {
        avatarImagem.src = evento.target.result;
    };

    leitor.readAsDataURL(arquivo);
});
// FINAL FOTO DE PERFIL


// VALIDAÇÃO DO FORMULÁRIO 
document.getElementById('formPerfil').addEventListener('submit', function (event) {
    event.preventDefault();

    // Campos
    const nome = document.getElementById('nome');
    const email = document.getElementById('email');
    const telefone = document.getElementById('telefone');

    // Erros
    const erroNome = document.getElementById('erroNome');
    const erroEmail = document.getElementById('erroEmail');
    const erroTelefone = document.getElementById('erroTelefone');

    // Reset erros
    erroNome.textContent = '';
    erroEmail.textContent = '';
    erroTelefone.textContent = '';

    let valido = true;

    // Validação nome
    if (nome.value.trim().length < 3) {
        erroNome.textContent = 'Informe um nome válido.';
        valido = false;
    }

    // Validação email
    if (!email.value.includes('@') || !email.value.includes('.')) {
        erroEmail.textContent = 'Informe um e-mail válido.';
        valido = false;
    }

    // Validação telefone
    const telefoneNumeros = telefone.value.replace(/\D/g, '');
    if (telefoneNumeros.length < 10) {
        erroTelefone.textContent = 'Informe um telefone válido.';
        valido = false;
    }

    // Se tudo estiver válido
    if (valido) {
        alert('Dados validados com sucesso!');
        // aqui futuramente você envia para o backend
    }
});

