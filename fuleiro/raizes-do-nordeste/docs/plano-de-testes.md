# Plano de Testes - Front-End Raízes do Nordeste

## Cenários de Teste
1. **Cadastro com dados válidos** → deve criar conta e redirecionar para unidades.
2. **Cadastro sem aceitar LGPD** → deve exibir erro e não prosseguir.
3. **Login com credenciais corretas** → acessa unidades.
4. **Login com senha errada** → mensagem de erro.
5. **Modo visitante** → navega sem login, carrinho funciona, mas não acumula pontos.
6. **Adicionar produto ao carrinho** → badge do carrinho atualiza.
7. **Alterar quantidade no carrinho** → subtotal e total recalculam.
8. **Finalizar pedido com sucesso** → gera pedido com status "recebido" e simula pontos.
9. **Acompanhamento automático de status** → a cada 8 segundos evolui até "entregue".
10. **Admin altera status do pedido** → salva e reflete no acompanhamento.
