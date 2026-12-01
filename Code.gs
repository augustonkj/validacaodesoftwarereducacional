// Apps Script: recebe as respostas do questionário e devolve os dados para a página de resultados.
// 1) Abra a planilha de destino > Extensões > Apps Script, cole este código.
// 2) Troque CHAVE por uma senha sua (serve para a página de resultados ler os dados).
// 3) Implantar > Nova implantação > Aplicativo da web > Executar como: eu; Quem pode acessar: Qualquer pessoa.
// 4) Copie a URL do aplicativo da web e cole nas duas páginas HTML (const ENDPOINT).

const CHAVE = 'troque-esta-chave';
const ABA = 'respostas';

const COLUNAS = ['data_hora','A1_formacao','A2_tempo','A3_etapa','A4_frequencia','A5_desafio','A6_metas',
  'P1','P2','P3','P4','P5','P6','P7','P8','T1','T2','T3','T4',
  'D1_beneficios','D2_limitacoes','D3_autonomia',
  'M1','M2','M3','M4','E1_mudaria','E2_sugestoes','tcle'];

function aba_() {
  const ss = SpreadsheetApp.getActiveSpreadsheet();
  let sh = ss.getSheetByName(ABA);
  if (!sh) { sh = ss.insertSheet(ABA); sh.appendRow(COLUNAS); sh.setFrozenRows(1); }
  return sh;
}

function doPost(e) {
  try {
    const d = JSON.parse(e.postData.contents);
    if (d.tcle !== 'CONCORDO') return saida_({ok:false, erro:'sem consentimento'});
    const row = COLUNAS.map(c => c === 'data_hora' ? new Date() : (d[c] === undefined ? '' : d[c]));
    aba_().appendRow(row);
    return saida_({ok:true});
  } catch (err) {
    return saida_({ok:false, erro:String(err)});
  }
}

function doGet(e) {
  if (!e.parameter || e.parameter.chave !== CHAVE) return saida_({ok:false, erro:'chave inválida'});
  const sh = aba_();
  const vals = sh.getDataRange().getValues();
  const head = vals.shift();
  const rows = vals.map(r => { const o = {}; head.forEach((h,i) => o[h] = r[i]); return o; });
  return saida_({ok:true, n:rows.length, respostas:rows});
}

function saida_(obj) {
  return ContentService.createTextOutput(JSON.stringify(obj)).setMimeType(ContentService.MimeType.JSON);
}
