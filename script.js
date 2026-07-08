// Aguarda o carregamento completo do DOM para segurança do script
document.addEventListener('DOMContentLoaded', () => {
    console.log("Sistema da 'Venda de Alface' iniciado com sucesso!");

    // Seletores iniciais de elementos
    const logoBtn = document.getElementById('logo-btn');
    const themeToggle = document.getElementById('theme-toggle');
    const cartBtn = document.getElementById('cart-btn');

    // Teste de clique na Logo
    if (logoBtn) {
        logoBtn.addEventListener('click', () => {
            console.log("Logo clicada.");
        });
    }

    // Teste de clique no Carrinho
    if (cartBtn) {
        cartBtn.addEventListener('click', () => {
            alert("O carrinho está vazio no momento!");
        });
    }
});