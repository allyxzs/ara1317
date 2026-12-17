<p align="center"><img src="assets/logo.svg" width="110" alt="ARA 1317 logo"></p>

# ARA 1317 · Arquivo de Arquivos Pessoais

**Seu arquivo pessoal preservado como um arquivo de verdade — localmente.**

[English](README.md) · [Português](README.pt-BR.md) · [Español](README.es.md)

![demo](assets/demo.gif)

O ARA 1317 mantém um registro de preservação de um arquivo pessoal: cartas, fotos, escrituras, fitas. Para cada registro, confere a soma de verificação, conta cópias, mede a completude dos metadados e a diversidade de guarda, pontua a preservação e sinaliza o que pode se perder primeiro.

## O que faz

- Nota de preservação por registro (soma de verificação, cópias, metadados, diversidade de guarda)
- Lista de risco: registros antigos, de cópia única ou sem verificação primeiro
- Resumo de cobertura por tipo de registro e lugar de guarda
- Painel, CLI e READMEs trilíngues EN/PT/ES; API local em 127.0.0.1:13170

## Como funciona a pontuação

Nota = soma de verificação conferida (30) + cópias, até 3 (30) + campos de metadados, até 6 (25) + guarda em 2+ lugares (15). Registros anteriores a 1970 com cópia única perdem 10 pontos. Abaixo de 60 é risco.

## Demonstração offline

A demonstração é determinística e offline: dados fictícios fixos, data de referência fixa (2026-12-17). Nunca toca a rede.

| Registro da demonstração | Nota |
|---|---|
| Grandmother's letters (1958) | 100 |
| Family photo scans | 86 |
| House deed copy | 30 |
| Voice tapes | 15 |

![O painel local](assets/print.png)

![Gráfico gerado pelo próprio código](assets/grafico.svg)

## Como rodar

```sh
./bin/ara1317 demo            # deterministic offline demo (JSON)
./bin/ara1317 analyze exemplo/registros.json   # analyse your own file
./bin/ara1317 grafico assets/grafico.svg
./bin/ara1317 serve           # http://127.0.0.1:13170
./bin/ara1317 --version
make check                   # tests + chart diff + demo + example
```

O painel é trilíngue (EN padrão, seletor PT/ES com preferência salva) e a CLI aceita `--lang en|pt|es` para notas e detalhes.

## Formato de entrada

Um array JSON (ou `{"records": [...]}`) de registros com `id`, `title`, `type`, `year`, `copies`, `checksumOk`, `metadataFields` e `storages`.

```json
[
  {
    "id": "cartas-1958",
    "title": "Grandmother's letters",
    "type": "letters",
    "year": 1958,
    "copies": 3,
    "checksumOk": true,
    "metadataFields": 6,
    "storages": [
      "nas",
      "external-drive",
      "cloud-folder"
    ]
  },
  {
    "id": "fotos-familia",
    "title": "Family photo scans",
    "type": "photos",
    "year": 1974,
    "copies": 2,
    "checksumOk": true,
    "metadataFields": 5,
    "storages": [
      "nas",
      "external-drive"
    ]
  },
  {
    "id": "receitas",
    "title": "Recipes notebook",
    "type": "notebook",
    "year": 1989,
    "copies": 2,
    "checksumOk": true,
    "metadataFields": 4,
    "storages": [
      "laptop",
      "external-drive"
    ]
  },
  {
    "id": "boletins",
    "title": "School reports",
    "type": "documents",
    "year": 1996,
    "copies": 1,
    "checksumOk": true,
    "metadataFields": 5,
    "storages": [
      "laptop"
    ]
  },
  {
    "id": "escritura",
    "title": "House deed copy",
    "type": "documents",
    "year": 2008,
    "copies": 1,
    "checksumOk": false,
    "metadataFields": 3,
    "storages": [
      "laptop"
    ]
  },
  {
    "id": "fitas-voz",
    "title": "Voice tapes",
    "type": "audio",
    "year": 1965,
    "copies": 1,
    "checksumOk": false,
    "metadataFields": 2,
    "storages": [
      "shoebox"
    ]
  }
]
```

## API local

| Route | Description |
|---|---|
| `GET /` | Trilingual dashboard (EN default, PT/ES selector, preference saved) |
| `GET /api/health` | `{"ok":true,"agente":"ara1317","porta":13170}` |
| `GET /api/demo?lang=en\|pt\|es` | Deterministic demo result |
| `POST /api/analyze?lang=en\|pt\|es` | Analyse a JSON body in the input format |

## Testes

```sh
make test
```

Os testes cobrem a pontuação do núcleo, a validação, a demonstração determinística, o gráfico, a API local e os três idiomas (dicionários EN/PT/ES com chaves idênticas, seletor de idioma com preferência salva e os três READMEs linkados).

## Privacidade

O servidor escuta só em `127.0.0.1`. Sem telemetria, sem CDN, sem chamadas externas, zero dependências — só a biblioteca padrão. Seus dados ficam na sua máquina.

## Limites honestos

Isto é um registro e uma lista de conferência, não uma ferramenta de backup: não copia, não calcula hash nem restaura seus arquivos, e uma nota não prova que o arquivo ainda abre. Confira somas com uma ferramenta real de hash e siga a regra 3-2-1 (3 cópias, 2 mídias, 1 fora de casa) para o que é insubstituível.

## Licença

MIT — veja [LICENSE](LICENSE).
