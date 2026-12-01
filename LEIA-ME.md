# Questionário on-line com cálculo automático do índice

Três arquivos:

- `questionario.html`: página do professor. Mostra o TCLE, os Blocos A a E, envia as respostas e exibe apenas "Respostas enviadas". Não mostra nota.
- `resultados.html`: página só sua. Carrega as respostas (com uma chave), calcula médias por item, alfa de Cronbach, notas P e T, recebe a rubrica de G e R, aplica pesos e regras de corte e mostra o índice, o radar e a sensibilidade. Recalcula a cada "Carregar respostas".
- `Code.gs`: script do Google que grava cada resposta numa planilha e devolve os dados para a página de resultados.

## Passo a passo (uma vez)

1. No Drive institucional, crie uma planilha vazia (ex.: "Respostas Wayground").
2. Nela, Extensões > Apps Script. Apague o conteúdo, cole `Code.gs`. Troque `troque-esta-chave` por uma senha sua. Salve.
3. Implantar > Nova implantação > tipo "Aplicativo da web". Executar como: **eu**. Quem pode acessar: **Qualquer pessoa**. Autorize quando pedir. Copie a **URL do aplicativo da web** (termina em `/exec`).
4. Abra `questionario.html` e `resultados.html` num editor de texto e cole essa URL em `const ENDPOINT = '...'`.
5. Em `questionario.html`, cole o texto integral do TCLE aprovado no bloco indicado.
6. Suba os dois HTML num repositório do GitHub com Pages ativado (como o Enlace). O link do questionário é o que vai no convite; o link de resultados você guarda para si (ele só mostra dados com a chave).
7. Teste: responda uma vez, veja a linha aparecer na aba `respostas` da planilha, abra `resultados.html`, digite a chave e clique em "Carregar respostas". Depois apague a linha de teste.

## Observações

- A chave protege a leitura, não a página em si: quem tiver a chave lê os dados. Não a coloque no repositório.
- A planilha fica na sua conta Google institucional; nada passa por outro serviço. O Apps Script não registra IP nem e-mail do respondente.
- Se mudar a lista de itens, altere nos dois HTML e em `COLUNAS` no `Code.gs` (e apague a aba `respostas` para que os cabeçalhos sejam recriados).
- Pesos, limiares e a rubrica G/R ficam salvos no navegador em que você abre a página de resultados; anote-os também na planilha.
- Para a tese, os cálculos oficiais continuam sendo os da planilha e do programa estatístico; a página é a automação prevista como desdobramento.
