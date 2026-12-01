const lampada = document.getElementById("lampada");

document.getElementById("acender").addEventListener("click", function() {
    lampada.src = "https://via.placeholder.com/100?text=ON";
});

document.getElementById("apagar").addEventListener("click", function() {
    lampada.src = "https://via.placeholder.com/100?text=OFF";
});

/*
Fluxo:
USUÁRIO -> CLIQUE -> EVENTO (addEventListener) -> FUNÇÃO -> ALTERAÇÃO NO DOM (lampada.src)
*/