/*
 * Banco de dados do painel. Mantido pelo Claude a partir dos extratos enviados no chat.
 *
 * Cada transação: data (AAAA-MM-DD), valor (negativo = saída), tipo, nome
 * (estabelecimento/pessoa, padronizado), categoria, obs (observação escrita no app
 * do banco, revisada e redigida com clareza) e, quando houver, nota (ligação com
 * outras transações ou dedução feita a partir do histórico).
 *
 * Categorias especiais (ver js/app.js): "Salário e renda" e "Recebimentos" são receitas;
 * "Investimentos" e "Transferência entre contas" não contam nem como receita nem como despesa.
 * Valor positivo numa categoria de despesa (troco, reembolso) abate o gasto daquela categoria.
 * Despesa sem destino identificável vai em "Outros".
 *
 * Associações fixas (aplicadas mesmo quando o extrato vem sem observação):
 *   Ronilson Gonçalves  -> Bar do Ronilson, "Bar e cigarro"
 *   Marcio Rogério Higino -> Lanches do Marcio, "Delivery"
 *   Nosso Gás (e Água)  -> água mineral/galão, "Contas da casa"
 *   M4 Produtos e Serviços (R$ 20) -> recarga de celular, "Contas da casa"
 *   99 Food             -> "Delivery"
 *   Débito em conta R$ 23,90 (dia 23) -> Spotify, "Assinaturas"
 *   Ana Klara Souza Silva -> Kakau (Ana Klara)
 *
 * Comida (regra do Gabriel, 08/12): "Delivery" só para o que vem de app de entrega (99 Food etc.)
 * ou o que ele anotar como lanche; comer ou beber fora -> "Lazer"; padaria e pão para casa -> "Mercado".
 */
window.FINANCAS = {
  atualizadoEm: '2026-12-14',
  extratos: [
    { conta: 'Nubank (conta)', de: '2026-11-01', ate: '2026-12-14' },
  ],
  transacoes: [
    // =============================== NOVEMBRO ===============================

    // ---------------- 01/11 ----------------
    { data: '2026-11-01', valor: -100.00, tipo: 'Pix enviado', nome: 'Laura Souza Silva', categoria: 'Lazer',
      obs: 'Devolução dos R$ 100 que peguei em dinheiro com a Laura e usei no churrasco.',
      nota: 'Churrasco: total de R$ 133, somando o Pix de R$ 33 para o Danilo (02/11).' },
    { data: '2026-11-01', valor: -20.00, tipo: 'Pix enviado', nome: 'M4 Produtos e Serviços', categoria: 'Contas da casa',
      obs: 'Recarga de celular.',
      nota: 'Na hora você não lembrou; é o mesmo recebedor e o mesmo valor da recarga de celular de 04/12.' },
    { data: '2026-11-01', valor: -12.00, tipo: 'Pix enviado', nome: 'Leonizio Azevedo Dias', categoria: 'Transporte',
      obs: 'Corrida de inDrive.' },
    { data: '2026-11-01', valor: -177.89, tipo: 'Débito', nome: 'Supermercados BH', categoria: 'Mercado' },
    { data: '2026-11-01', valor: -14.50, tipo: 'Pix enviado', nome: 'Guilherme Oliveira Silva Júnior', categoria: 'Transporte',
      obs: 'Corrida de inDrive.' },

    // ---------------- 02/11 ----------------
    { data: '2026-11-02', valor: -24.00, tipo: 'Pix enviado', nome: 'Marcelo Oliveira Santos', categoria: 'Transporte',
      obs: 'Corrida de inDrive ou Uber.' },
    { data: '2026-11-02', valor: -33.00, tipo: 'Pix enviado', nome: 'Danilo Nunes de Oliveira', categoria: 'Lazer',
      obs: 'Minha parte no churrasco: R$ 133 no total, sendo R$ 33 neste Pix e R$ 100 no dinheiro que peguei com a Laura.',
      nota: 'Churrasco: total de R$ 133, somando o Pix de R$ 100 para a Laura (01/11).' },
    { data: '2026-11-02', valor: -25.00, tipo: 'Pix enviado', nome: 'Eduardo Henrique da Silva Rozado', categoria: 'Transporte',
      obs: 'Corrida de aplicativo (Uber ou inDrive).' },

    // ---------------- 03/11 ----------------
    { data: '2026-11-03', valor: -300.00, tipo: 'Pix enviado', nome: 'Kakau (Ana Klara)', categoria: 'Outros',
      obs: 'Enviado à Kakau para a carteira de táxi e corridas de Uber; só uma pequena parte foi Uber.',
      nota: 'R$ 42,44 voltaram de troco em 04/11. Custo real: R$ 257,56.' },
    { data: '2026-11-03', valor: -17.00, tipo: 'Débito', nome: 'Nosso Gás e Água', categoria: 'Contas da casa',
      obs: 'Galão de água.' },
    { data: '2026-11-03', valor: -17.98, tipo: 'Débito', nome: 'Juvenal Supermercado', categoria: 'Mercado' },

    // ---------------- 04/11 ----------------
    { data: '2026-11-04', valor: 42.44, tipo: 'Pix recebido', nome: 'Kakau (Ana Klara)', categoria: 'Outros',
      obs: 'Troco dos R$ 300 que enviei à Kakau no dia anterior.',
      nota: 'Abate o gasto em Outros; não é renda.' },
    { data: '2026-11-04', valor: -78.05, tipo: 'Pix enviado', nome: '99 Food', categoria: 'Delivery',
      obs: 'Pedido de Burger King pelo 99 Food.' },

    // ---------------- 05/11 ----------------
    { data: '2026-11-05', valor: 3600.00, tipo: 'Pix recebido', nome: 'JN Content Mídia Digital', categoria: 'Salário e renda',
      obs: 'Salário.' },
    { data: '2026-11-05', valor: -1031.90, tipo: 'Boleto', nome: 'Certa Imóveis', categoria: 'Moradia',
      obs: 'Aluguel.' },
    { data: '2026-11-05', valor: -437.82, tipo: 'Boleto', nome: 'Bulbe Energia', categoria: 'Contas da casa',
      obs: 'Conta de energia elétrica.' },
    { data: '2026-11-05', valor: -53.00, tipo: 'Pix enviado', nome: 'Lanches do Marcio', categoria: 'Delivery',
      obs: 'Lanche.' },

    // ---------------- 06/11 ----------------
    { data: '2026-11-06', valor: -44.77, tipo: 'Débito', nome: 'Juvenal Supermercado', categoria: 'Mercado',
      obs: 'Compras de mercado, verduras e ração.' },
    { data: '2026-11-06', valor: -99.90, tipo: 'Pix enviado', nome: 'IBI Telecom', categoria: 'Contas da casa',
      obs: 'Conta de internet.' },
    { data: '2026-11-06', valor: -407.81, tipo: 'Boleto', nome: 'Fatura Nubank', categoria: 'Fatura do cartão',
      obs: 'Pagamento do cartão de crédito.' },
    { data: '2026-11-06', valor: -29.29, tipo: 'Boleto', nome: 'Fatura Nubank', categoria: 'Fatura do cartão',
      obs: 'Pagamento do cartão de crédito.' },
    { data: '2026-11-06', valor: -12.00, tipo: 'Débito', nome: 'Carlos Cuba (Mercado Pago)', categoria: 'Transporte',
      obs: 'Corrida de Uber.' },
    { data: '2026-11-06', valor: -6.00, tipo: 'Débito', nome: 'Shopping Gov. Valadares', categoria: 'Lazer',
      obs: 'Sorvete no shopping.' },
    { data: '2026-11-06', valor: -19.66, tipo: 'Débito', nome: 'Farmácia Indiana', categoria: 'Saúde',
      obs: 'Compra na farmácia.' },
    { data: '2026-11-06', valor: -463.16, tipo: 'Débito', nome: 'Supermercados BH', categoria: 'Mercado',
      obs: 'Compras de mercado.' },
    { data: '2026-11-06', valor: -19.00, tipo: 'Pix enviado', nome: 'Ariel Almeida Lopes de Oliveira', categoria: 'Transporte',
      obs: 'Corrida de Uber.' },
    { data: '2026-11-06', valor: -10.00, tipo: 'Débito', nome: 'Bar do Ronilson', categoria: 'Bar e cigarro',
      obs: 'Cigarro Paiol.' },

    // ---------------- 07/11 ----------------
    { data: '2026-11-07', valor: -108.71, tipo: 'Débito', nome: 'Juvenal Supermercado', categoria: 'Mercado' },

    // ---------------- 08/11 ----------------
    { data: '2026-11-08', valor: -22.64, tipo: 'Débito', nome: 'Juvenal Supermercado', categoria: 'Mercado' },
    { data: '2026-11-08', valor: -88.40, tipo: 'Pix enviado', nome: 'Amazon', categoria: 'Compras',
      obs: 'Utensílios para a casa.' },
    { data: '2026-11-08', valor: -41.36, tipo: 'Pix enviado', nome: 'Kakau (Ana Klara)', categoria: 'Pets',
      obs: 'Casinha de transporte para os gatos, que compramos juntos.' },
    { data: '2026-11-08', valor: -26.00, tipo: 'Débito', nome: 'Bar do Ronilson', categoria: 'Bar e cigarro',
      obs: 'Cigarro e cerveja no bar.' },

    // ---------------- 09/11 ----------------
    { data: '2026-11-09', valor: -13.98, tipo: 'Débito', nome: 'Juvenal Supermercado', categoria: 'Mercado' },
    { data: '2026-11-09', valor: -44.95, tipo: 'Pix enviado', nome: '99 Food', categoria: 'Delivery' },

    // ---------------- 10/11 ----------------
    { data: '2026-11-10', valor: -95.10, tipo: 'Débito', nome: 'Juvenal Supermercado', categoria: 'Mercado' },
    { data: '2026-11-10', valor: -26.00, tipo: 'Débito', nome: 'Bar do Ronilson', categoria: 'Bar e cigarro',
      obs: 'Cerveja e cigarro no bar.' },

    // ---------------- 11/11 ----------------
    { data: '2026-11-11', valor: 250.00, tipo: 'Pix recebido', nome: 'Melissa Tainara Correia Viana', categoria: 'Recebimentos' },
    { data: '2026-11-11', valor: 250.00, tipo: 'Pix recebido', nome: 'Melissa Tainara Correia Viana', categoria: 'Recebimentos' },
    { data: '2026-11-11', valor: -17.00, tipo: 'Débito', nome: 'Nosso Gás e Água', categoria: 'Contas da casa',
      obs: 'Água mineral.' },

    // ---------------- 12/11 ----------------
    { data: '2026-11-12', valor: -29.12, tipo: 'Boleto', nome: 'Receita Federal (DARF)', categoria: 'Impostos e tarifas' },
    { data: '2026-11-12', valor: -10.00, tipo: 'Pix enviado', nome: 'Israel Santos Barbosa', categoria: 'Transporte',
      obs: 'Corrida de Uber.' },
    { data: '2026-11-12', valor: -103.80, tipo: 'Débito', nome: 'Burger King', categoria: 'Lazer',
      nota: 'Compra no débito no próprio Burger King, então contei como saída (Lazer).' },
    { data: '2026-11-12', valor: -10.00, tipo: 'Débito', nome: 'Burger King', categoria: 'Lazer',
      nota: 'Mesma ida ao Burger King da compra de R$ 103,80.' },
    { data: '2026-11-12', valor: -12.99, tipo: 'Débito', nome: 'Americanas', categoria: 'Compras',
      obs: 'Escorredor de talheres para a casa.' },
    { data: '2026-11-12', valor: -17.00, tipo: 'Pix enviado', nome: 'Silas Israel de Souza e Silva', categoria: 'Transporte',
      obs: 'Corrida de Uber.' },

    // ---------------- 13/11 ----------------
    { data: '2026-11-13', valor: -175.03, tipo: 'Débito', nome: 'Juvenal Supermercado', categoria: 'Mercado' },
    { data: '2026-11-13', valor: -26.00, tipo: 'Débito', nome: 'Bar do Ronilson', categoria: 'Bar e cigarro',
      obs: 'Cerveja e cigarro no bar.' },

    // ---------------- 14/11 ----------------
    { data: '2026-11-14', valor: -47.95, tipo: 'Débito', nome: 'Juvenal Supermercado', categoria: 'Mercado' },

    // ---------------- 15/11 ----------------
    { data: '2026-11-15', valor: -9.00, tipo: 'Pix enviado', nome: 'Bruno Carvalho de Rezende', categoria: 'Transporte',
      obs: 'Corrida de Uber.' },
    { data: '2026-11-15', valor: -15.00, tipo: 'Pix enviado', nome: 'Matheus Henrique de Oliveira', categoria: 'Transporte',
      obs: 'Corrida de Uber.' },

    // ---------------- 17/11 ----------------
    { data: '2026-11-17', valor: -43.96, tipo: 'Débito', nome: 'Juvenal Supermercado', categoria: 'Mercado' },
    { data: '2026-11-17', valor: -119.21, tipo: 'Pix enviado', nome: 'Águas de Governador Valadares', categoria: 'Contas da casa',
      obs: 'Conta de água.' },
    { data: '2026-11-17', valor: -18.00, tipo: 'Débito', nome: 'Bar do Ronilson', categoria: 'Bar e cigarro',
      obs: 'Cigarro no bar.' },

    // ---------------- 18/11 ----------------
    { data: '2026-11-18', valor: -55.39, tipo: 'Pix enviado', nome: 'Farmácia Indiana', categoria: 'Saúde' },
    { data: '2026-11-18', valor: -25.96, tipo: 'Débito', nome: 'Juvenal Supermercado', categoria: 'Mercado' },

    // ---------------- 19/11 ----------------
    { data: '2026-11-19', valor: -72.00, tipo: 'Débito', nome: 'Lanches do Marcio', categoria: 'Delivery',
      obs: 'Lanche por delivery.' },

    // ---------------- 20/11 ----------------
    { data: '2026-11-20', valor: -35.00, tipo: 'Débito', nome: 'Bar do Ronilson', categoria: 'Bar e cigarro',
      obs: 'Cerveja e cigarro no bar.' },

    // ---------------- 21/11 ----------------
    { data: '2026-11-21', valor: -152.94, tipo: 'Débito', nome: 'Juvenal Supermercado', categoria: 'Mercado' },
    { data: '2026-11-21', valor: -14.98, tipo: 'Débito', nome: 'Juvenal Supermercado', categoria: 'Mercado' },
    { data: '2026-11-21', valor: -17.00, tipo: 'Débito', nome: 'Nosso Gás e Água', categoria: 'Contas da casa',
      obs: 'Galão de água mineral.' },

    // ---------------- 23/11 ----------------
    { data: '2026-11-23', valor: -23.90, tipo: 'Débito em conta', nome: 'Spotify', categoria: 'Assinaturas',
      obs: 'Assinatura mensal do Spotify.',
      nota: 'Débito automático que se repete todo dia 23; no extrato aparece só como "Débito em conta".' },
    { data: '2026-11-23', valor: -112.85, tipo: 'Pix enviado', nome: 'Claude (via Mercado Pago)', categoria: 'Assinaturas',
      obs: 'Pagamento mensal do Claude, feito pela minha conta no Mercado Pago.',
      nota: 'É um Pix para a minha própria conta, mas conta como gasto: paga a assinatura.' },
    { data: '2026-11-23', valor: -86.05, tipo: 'Boleto', nome: 'Simples Nacional (DAS)', categoria: 'Impostos e tarifas' },
    { data: '2026-11-23', valor: -23.65, tipo: 'Débito', nome: 'Juvenal Supermercado', categoria: 'Mercado' },

    // ---------------- 24/11 ----------------
    { data: '2026-11-24', valor: 2050.00, tipo: 'Pix recebido', nome: 'Bruno Albiero Negócios Digitais', categoria: 'Salário e renda' },
    { data: '2026-11-24', valor: -2200.00, tipo: 'Aplicação', nome: 'RDB Nubank', categoria: 'Investimentos',
      nota: 'Dinheiro guardado; não conta como gasto.' },
    { data: '2026-11-24', valor: -25.31, tipo: 'Pix enviado', nome: '99 Food', categoria: 'Delivery',
      nota: 'Dois pedidos de R$ 25,31 neste dia. O mesmo valor se repete em 01/12 e 02/12, então parece um pedido habitual, e não cobrança duplicada.' },
    { data: '2026-11-24', valor: -36.00, tipo: 'Débito', nome: 'Bar do Ronilson', categoria: 'Bar e cigarro',
      obs: 'Cigarro e cerveja no bar.' },
    { data: '2026-11-24', valor: -25.31, tipo: 'Pix enviado', nome: '99 Food', categoria: 'Delivery',
      nota: 'Dois pedidos de R$ 25,31 neste dia. O mesmo valor se repete em 01/12 e 02/12, então parece um pedido habitual, e não cobrança duplicada.' },

    // ---------------- 25/11 ----------------
    { data: '2026-11-25', valor: -20.47, tipo: 'Débito', nome: 'Juvenal Supermercado', categoria: 'Mercado' },

    // ---------------- 26/11 ----------------
    { data: '2026-11-26', valor: -32.55, tipo: 'Débito', nome: 'Juvenal Supermercado', categoria: 'Mercado' },

    // ---------------- 27/11 ----------------
    { data: '2026-11-27', valor: -112.20, tipo: 'Débito', nome: 'Juvenal Supermercado', categoria: 'Mercado' },
    { data: '2026-11-27', valor: -26.00, tipo: 'Débito', nome: 'Bar do Ronilson', categoria: 'Bar e cigarro',
      nota: 'Sem observação no extrato; associado ao bar como as demais compras no Ronilson.' },

    // ---------------- 28/11 ----------------
    { data: '2026-11-28', valor: -40.96, tipo: 'Débito', nome: 'Juvenal Supermercado', categoria: 'Mercado' },
    { data: '2026-11-28', valor: -17.00, tipo: 'Débito', nome: 'Nosso Gás e Água', categoria: 'Contas da casa',
      obs: 'Água mineral.' },
    { data: '2026-11-28', valor: -100.00, tipo: 'Débito', nome: 'Lanches do Marcio', categoria: 'Delivery',
      obs: 'Lanche.' },

    // ---------------- 29/11 ----------------
    { data: '2026-11-29', valor: 200.00, tipo: 'Resgate', nome: 'RDB Nubank', categoria: 'Investimentos' },
    { data: '2026-11-29', valor: -29.54, tipo: 'Pix enviado', nome: '99 Food', categoria: 'Delivery' },
    { data: '2026-11-29', valor: -15.00, tipo: 'Débito', nome: 'Leonizio Azevedo Dias', categoria: 'Transporte',
      obs: 'Corrida de Uber.',
      nota: 'Mesmo motorista da corrida de inDrive de 01/11 (no extrato aparece como "Infpay* Leonizio Azeve").' },
    { data: '2026-11-29', valor: -70.91, tipo: 'Débito', nome: 'Pizzaria Vieira Gourmet', categoria: 'Lazer',
      obs: 'A Kakau foi na pizzaria.' },
    { data: '2026-11-29', valor: -12.00, tipo: 'Débito', nome: 'Rodrigo Bonfim Leite', categoria: 'Transporte',
      obs: 'Corrida de Uber.',
      nota: 'A maquininha está registrada como "Sorveteria Esplanadinha", mas a sua observação diz que foi Uber.' },

    // ---------------- 30/11 ----------------
    { data: '2026-11-30', valor: -17.08, tipo: 'Débito', nome: 'Panificadora do Vall', categoria: 'Mercado',
      obs: 'Padaria.' },
    { data: '2026-11-30', valor: -40.96, tipo: 'Débito', nome: 'Juvenal Supermercado', categoria: 'Mercado' },
    { data: '2026-11-30', valor: -37.98, tipo: 'Pix enviado', nome: 'Kakau (Ana Klara)', categoria: 'Delivery',
      obs: 'Pizza.' },

    // =============================== DEZEMBRO ===============================

    // ---------------- 01/12 ----------------
    { data: '2026-12-01', valor: 50.00, tipo: 'Resgate', nome: 'RDB Nubank', categoria: 'Investimentos' },
    { data: '2026-12-01', valor: -25.31, tipo: 'Pix enviado', nome: '99 Food', categoria: 'Delivery' },
    { data: '2026-12-01', valor: -26.00, tipo: 'Pix enviado', nome: 'Kakau (Ana Klara)', categoria: 'Delivery',
      obs: 'Lanche.' },
    { data: '2026-12-01', valor: -13.98, tipo: 'Débito', nome: 'Juvenal Supermercado', categoria: 'Mercado' },
    { data: '2026-12-01', valor: -18.00, tipo: 'Débito', nome: 'Bar do Ronilson', categoria: 'Bar e cigarro',
      nota: 'Sem observação no extrato; associado ao bar como as demais compras no Ronilson.' },

    // ---------------- 02/12 ----------------
    { data: '2026-12-02', valor: 50.00, tipo: 'Resgate', nome: 'RDB Nubank', categoria: 'Investimentos' },
    { data: '2026-12-02', valor: 276.19, tipo: 'Resgate', nome: 'RDB Nubank', categoria: 'Investimentos',
      nota: 'Resgate do valor exato da compra no Big Mais deste dia.' },
    { data: '2026-12-02', valor: -16.97, tipo: 'Débito', nome: 'Juvenal Supermercado', categoria: 'Mercado' },
    { data: '2026-12-02', valor: -21.74, tipo: 'Pix enviado', nome: 'Kakau (Ana Klara)', categoria: 'Delivery',
      obs: 'Lanche.' },
    { data: '2026-12-02', valor: -25.31, tipo: 'Pix enviado', nome: '99 Food', categoria: 'Delivery' },
    { data: '2026-12-02', valor: -276.19, tipo: 'Pix enviado', nome: 'Big Mais Supermercados', categoria: 'Mercado',
      nota: 'Pago com um resgate do RDB de mesmo valor, feito no mesmo dia. Voltaram R$ 9,63 de reembolso em 03/12.' },

    // ---------------- 03/12 ----------------
    { data: '2026-12-03', valor: 100.00, tipo: 'Resgate', nome: 'RDB Nubank', categoria: 'Investimentos' },
    { data: '2026-12-03', valor: 9.63, tipo: 'Reembolso', nome: 'Big Mais Supermercados', categoria: 'Mercado',
      nota: 'Reembolso da compra de 02/12 no Big Mais; abate o gasto com mercado.' },
    { data: '2026-12-03', valor: -25.65, tipo: 'Débito', nome: 'Juvenal Supermercado', categoria: 'Mercado' },
    { data: '2026-12-03', valor: -28.47, tipo: 'Débito', nome: 'Juvenal Supermercado', categoria: 'Mercado' },

    // ---------------- 04/12 ----------------
    { data: '2026-12-04', valor: 3600.00, tipo: 'Pix recebido', nome: 'JN Content Mídia Digital', categoria: 'Salário e renda',
      obs: 'Salário.' },
    { data: '2026-12-04', valor: 1523.81, tipo: 'Resgate', nome: 'RDB Nubank', categoria: 'Investimentos' },
    { data: '2026-12-04', valor: -3000.00, tipo: 'Aplicação', nome: 'RDB Nubank', categoria: 'Investimentos',
      nota: 'Dinheiro guardado; não conta como gasto.' },
    { data: '2026-12-04', valor: -17.00, tipo: 'Débito', nome: 'Nosso Gás e Água', categoria: 'Contas da casa',
      obs: 'Água mineral.' },
    { data: '2026-12-04', valor: -20.00, tipo: 'Pix enviado', nome: 'M4 Produtos e Serviços', categoria: 'Contas da casa',
      obs: 'Recarga de celular.' },
    { data: '2026-12-04', valor: -45.94, tipo: 'Débito', nome: 'Juvenal Supermercado', categoria: 'Mercado' },

    // ---------------- 05/12 ----------------
    { data: '2026-12-05', valor: 1000.00, tipo: 'Resgate', nome: 'RDB Nubank', categoria: 'Investimentos' },
    { data: '2026-12-05', valor: -21.69, tipo: 'Pix enviado', nome: 'Farmácia Indiana', categoria: 'Saúde' },
    { data: '2026-12-05', valor: -16.98, tipo: 'Débito', nome: 'Juvenal Supermercado', categoria: 'Mercado' },
    { data: '2026-12-05', valor: -25.00, tipo: 'Pix enviado', nome: 'Ramom Maxiliano Inácio da Silva', categoria: 'Transporte',
      obs: 'Corrida de Uber.' },
    { data: '2026-12-05', valor: -274.20, tipo: 'Débito', nome: 'Mati Food Lab', categoria: 'Lazer',
      obs: 'Saímos para jantar.' },
    { data: '2026-12-05', valor: -45.89, tipo: 'Débito', nome: 'Farmácia Indiana', categoria: 'Saúde',
      obs: 'Compra na farmácia.' },
    { data: '2026-12-05', valor: -19.00, tipo: 'Pix enviado', nome: 'Ítalo Macedo Leal', categoria: 'Transporte',
      obs: 'Corrida de Uber.' },
    { data: '2026-12-05', valor: -18.00, tipo: 'Débito', nome: 'Bar do Ronilson', categoria: 'Bar e cigarro',
      nota: 'Sem observação no extrato; associado ao bar como as demais compras no Ronilson.' },

    // ---------------- 06/12 ----------------
    { data: '2026-12-06', valor: -35.00, tipo: 'Débito', nome: 'Lanches do Marcio', categoria: 'Mercado',
      obs: 'Refrigerante e sorvete.',
      nota: 'Em 10/12 você anotou que refrigerante no Marcio entra em Mercado, então este também foi para Mercado.' },

    // ---------------- 07/12 ----------------
    { data: '2026-12-07', valor: -120.00, tipo: 'Débito', nome: 'Corpus Academia', categoria: 'Academia',
      nota: 'Mensalidade da academia: mesmo valor pago à Corpus Academia em setembro e outubro.' },
    { data: '2026-12-07', valor: -16.89, tipo: 'Débito', nome: 'Juvenal Supermercado', categoria: 'Mercado' },

    // ---------------- 08/12 ----------------
    // Três Pix para a Nubank (R$ 620,34 + R$ 620,34 + R$ 29,29) voltaram por estorno no mesmo dia;
    // a fatura foi paga de fato pelos boletos de R$ 620,34 e R$ 29,29. Pix e estornos se anulam ("Estornado").
    { data: '2026-12-08', valor: -620.34, tipo: 'Pix enviado', nome: 'Nubank (Pix devolvido)', categoria: 'Estornado',
      nota: 'Tentativa de pagar a fatura por Pix; o valor voltou por estorno no mesmo dia.' },
    { data: '2026-12-08', valor: 620.34, tipo: 'Estorno', nome: 'Nubank (Pix devolvido)', categoria: 'Estornado' },
    { data: '2026-12-08', valor: -620.34, tipo: 'Pix enviado', nome: 'Nubank (Pix devolvido)', categoria: 'Estornado',
      nota: 'Tentativa de pagar a fatura por Pix; o valor voltou por estorno no mesmo dia.' },
    { data: '2026-12-08', valor: 620.34, tipo: 'Estorno', nome: 'Nubank (Pix devolvido)', categoria: 'Estornado' },
    { data: '2026-12-08', valor: -29.29, tipo: 'Pix enviado', nome: 'Nubank (Pix devolvido)', categoria: 'Estornado',
      nota: 'Tentativa de pagar a fatura por Pix; o valor voltou por estorno no mesmo dia.' },
    { data: '2026-12-08', valor: 29.29, tipo: 'Estorno', nome: 'Nubank (Pix devolvido)', categoria: 'Estornado' },
    { data: '2026-12-08', valor: -1031.90, tipo: 'Boleto', nome: 'Certa Imóveis', categoria: 'Moradia',
      nota: 'Aluguel: mesmo boleto e valor de novembro.' },
    { data: '2026-12-08', valor: -375.61, tipo: 'Pix enviado', nome: 'Bulbe Energia', categoria: 'Contas da casa',
      nota: 'Conta de energia elétrica.' },
    { data: '2026-12-08', valor: -173.43, tipo: 'Pix enviado', nome: 'Águas de Governador Valadares', categoria: 'Contas da casa',
      nota: 'Conta de água.' },
    { data: '2026-12-08', valor: -99.90, tipo: 'Pix enviado', nome: 'IBI Telecom', categoria: 'Contas da casa',
      nota: 'Conta de internet.' },
    { data: '2026-12-08', valor: -620.34, tipo: 'Boleto', nome: 'Fatura Nubank', categoria: 'Fatura do cartão',
      nota: 'Pagamento do cartão de crédito (depois que os Pix foram devolvidos).' },
    { data: '2026-12-08', valor: -29.29, tipo: 'Boleto', nome: 'Fatura Nubank', categoria: 'Fatura do cartão',
      nota: 'Pagamento do cartão de crédito (depois que os Pix foram devolvidos).' },
    { data: '2026-12-08', valor: -25.13, tipo: 'Débito', nome: 'Juvenal Supermercado', categoria: 'Mercado' },
    { data: '2026-12-08', valor: -24.00, tipo: 'Débito', nome: 'Bar do Ronilson', categoria: 'Bar e cigarro',
      nota: 'Sem observação no extrato; associado ao bar como as demais compras no Ronilson.' },

    // ---------------- 09/12 ----------------
    { data: '2026-12-09', valor: 2000.00, tipo: 'Resgate', nome: 'RDB Nubank', categoria: 'Investimentos' },
    { data: '2026-12-09', valor: -52.00, tipo: 'Débito', nome: 'Jarv Agropecuária', categoria: 'Pets',
      obs: 'Caixinha de transporte dos gatos.' },
    { data: '2026-12-09', valor: -69.80, tipo: 'Débito', nome: 'Millard Pijamas', categoria: 'Compras',
      obs: 'Presente que a Kakau comprou para o amigo oculto com os amigos.' },
    { data: '2026-12-09', valor: -24.00, tipo: 'Pix enviado', nome: 'Kakau (Ana Klara)', categoria: 'Outros',
      obs: 'Kakau comprando algo.' },
    { data: '2026-12-09', valor: -37.99, tipo: 'Débito', nome: 'Ilha dos Pets (Mercado Pago)', categoria: 'Pets',
      obs: 'Areia para os gatos.' },
    { data: '2026-12-09', valor: -49.59, tipo: 'Pix enviado', nome: '99 Food', categoria: 'Delivery' },

    // ---------------- 10/12 ----------------
    { data: '2026-12-10', valor: 146.00, tipo: 'Pix recebido', nome: 'Ronaldo Gabriel Castro dos Santos', categoria: 'Recebimentos' },
    { data: '2026-12-10', valor: -100.00, tipo: 'Pix enviado', nome: 'Kakau (Ana Klara)', categoria: 'Pets',
      obs: 'Remédio dos gatos.' },
    { data: '2026-12-10', valor: -62.25, tipo: 'Pix enviado', nome: '99 Food', categoria: 'Delivery' },
    { data: '2026-12-10', valor: -20.00, tipo: 'Débito', nome: 'Lanches do Marcio', categoria: 'Mercado',
      obs: 'Coca-Cola; entra em Mercado.' },

    // ---------------- 11/12 ----------------
    { data: '2026-12-11', valor: 250.00, tipo: 'Pix recebido', nome: 'Isaac Alexandre Gomes Viana', categoria: 'Recebimentos' },
    { data: '2026-12-11', valor: -29.18, tipo: 'Pix enviado', nome: 'iFood', categoria: 'Delivery' },
    { data: '2026-12-11', valor: -41.36, tipo: 'Pix enviado', nome: 'iFood', categoria: 'Delivery' },
    { data: '2026-12-11', valor: -23.00, tipo: 'Débito', nome: 'Bar do Ronilson', categoria: 'Bar e cigarro',
      nota: 'Sem observação no extrato; associado ao bar como as demais compras no Ronilson.' },
    { data: '2026-12-11', valor: -49.59, tipo: 'Pix enviado', nome: '99 Food', categoria: 'Delivery' },
    { data: '2026-12-11', valor: -63.80, tipo: 'Débito', nome: 'Pipa Pizza', categoria: 'Lazer',
      obs: 'Saidinha da Kakau.' },
    { data: '2026-12-11', valor: -56.00, tipo: 'Pix enviado', nome: 'Mariana Marques Sena', categoria: 'Lazer',
      obs: 'Saidinha da Kakau.' },

    // ---------------- 12/12 ----------------
    { data: '2026-12-12', valor: -17.47, tipo: 'Débito', nome: 'Juvenal Supermercado', categoria: 'Mercado' },
    { data: '2026-12-12', valor: -17.00, tipo: 'Pix enviado', nome: 'Renato Peixoto da Silva', categoria: 'Transporte',
      obs: 'Corrida de Uber.' },
    { data: '2026-12-12', valor: -49.59, tipo: 'Pix enviado', nome: '99 Food', categoria: 'Delivery' },

    // ---------------- 13/12 ----------------
    { data: '2026-12-13', valor: 19.80, tipo: 'Reembolso', nome: '99 (corrida)', categoria: 'Transporte',
      nota: 'Reembolso do Pix de R$ 19,80 para a 99 feito no mesmo dia; os dois se anulam.' },
    { data: '2026-12-13', valor: -11.98, tipo: 'Débito', nome: 'Juvenal Supermercado', categoria: 'Mercado' },
    { data: '2026-12-13', valor: -19.80, tipo: 'Pix enviado', nome: '99 (corrida)', categoria: 'Transporte',
      nota: 'Pagamento à 99 (app de corrida) que foi reembolsado no mesmo dia.' },
    { data: '2026-12-13', valor: -32.00, tipo: 'Pix enviado', nome: 'Luiz Filipe Simões de Souza', categoria: 'Transporte',
      obs: 'Corrida de Uber.' },
    { data: '2026-12-13', valor: -30.00, tipo: 'Pix enviado', nome: 'Rodney William de Faria Celestino', categoria: 'Transporte',
      obs: 'Corrida de Uber.' },
    { data: '2026-12-13', valor: -33.33, tipo: 'Pix enviado', nome: 'Luiz Gustavo de Freitas Santos', categoria: 'Lazer',
      obs: 'Saidinha da Kakau.' },
    { data: '2026-12-13', valor: -29.50, tipo: 'Pix enviado', nome: 'Marques Jaques Gomes', categoria: 'Lazer',
      obs: 'Saidinha da Kakau.' },

    // ---------------- 14/12 ----------------
    { data: '2026-12-14', valor: -50.00, tipo: 'Pix enviado', nome: 'Kakau (Ana Klara)', categoria: 'Transporte',
      obs: 'Uber e táxi da Kakau.',
      nota: 'Pago na conta MEI dela (táxi).' },
    { data: '2026-12-14', valor: -14.00, tipo: 'Débito', nome: 'Edmilson (Infpay)', categoria: 'Transporte',
      obs: 'Corrida de Uber.' },
    { data: '2026-12-14', valor: -11.98, tipo: 'Débito', nome: 'Juvenal Supermercado', categoria: 'Mercado' },
  ],
};
