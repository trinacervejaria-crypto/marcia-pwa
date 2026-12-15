# Aplicativo da Marcia (PWA)

Área restrita da Marcia em `marcia.melhoramigo.eco.br`, feita pelo Marcelo.
Chat estilo WhatsApp com despertador, Meu dia e Respirar.

## Código de acesso
O código pessoal ainda **não foi definido**. Editar `config.js` e trocar
`TROCAR-ESTE-CODIGO` pelo código escolhido. Enquanto estiver o placeholder,
a tela avisa e deixa entrar para testar. Código no site é trava simples de
conveniência; restrição forte exige backend com autenticação.

## Hospedagem prevista
GitHub Pages a partir deste repositório (branch `main`, raiz), com o arquivo
`CNAME` apontando para `marcia.melhoramigo.eco.br`.

Registro DNS a adicionar no Registro.br (zona de `melhoramigo.eco.br`,
modo avançado), depois que a transição passar:

- Tipo: `CNAME`
- Nome: `marcia`
- Dados: `trinacervejaria-crypto.github.io`

Não alterar os servidores DNS nem outros registros.

## Limites desta versão
- Conversa e configurações persistem só no aparelho (localStorage).
- Despertador toca com o aplicativo aberto; notificação push de verdade
  exige backend.
- Respostas são locais/regradas; chat com memória no servidor exige
  backend + IA (API) com autenticação da Marcia.
