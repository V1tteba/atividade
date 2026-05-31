function enviarWhatsApp(){

    let nome = document.getElementById("nome").value;
    let mensagem = document.getElementById("mensagem").value;

    let texto =
    "Nome: " + nome +
    "%0AMensagem: " + mensagem;

    let telefone = "5581999999999";

    window.open(
      "https://wa.me/" +
      telefone +
      "?text=" +
      texto
    );
}