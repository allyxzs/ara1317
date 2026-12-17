<p align="center"><img src="assets/logo.svg" width="110" alt="ARA 1317 logo"></p>

# ARA 1317 · Archivo de Archivos Personales

**Tu archivo personal preservado como un archivo de verdad, localmente.**

[English](README.md) · [Português](README.pt-BR.md) · [Español](README.es.md)

![demo](assets/demo.gif)

ARA 1317 mantiene un registro de preservación de un archivo personal: cartas, fotos, escrituras, cintas. Para cada registro comprueba la suma de verificación, cuenta copias, mide la completitud de los metadatos y la diversidad de custodia, puntúa la preservación y señala lo que podría perderse primero.

## Qué hace

- Nota de preservación por registro (suma de verificación, copias, metadatos, diversidad de custodia)
- Lista de riesgo: registros antiguos, de copia única o sin verificar primero
- Resumen de cobertura por tipo de registro y lugar de custodia
- Panel, CLI y README trilingües EN/PT/ES; API local en 127.0.0.1:13170

## Cómo funciona la puntuación

Nota = suma de verificación comprobada (30) + copias, hasta 3 (30) + campos de metadatos, hasta 6 (25) + custodia en 2+ lugares (15). Los registros anteriores a 1970 con copia única pierden 10 puntos. Por debajo de 60 hay riesgo.

## Demostración sin conexión

La demostración es determinista y sin conexión: datos ficticios fijos, fecha de referencia fija (2026-12-17). Nunca toca la red.

| Registro de la demostración | Nota |
|---|---|
| Grandmother's letters (1958) | 100 |
| Family photo scans | 86 |
| House deed copy | 30 |
| Voice tapes | 15 |

![El panel local](assets/print.png)

![Gráfico generado por el propio código](assets/grafico.svg)

## Cómo ejecutarlo

```sh
./bin/ara1317 demo            # deterministic offline demo (JSON)
./bin/ara1317 analyze exemplo/registros.json   # analyse your own file
./bin/ara1317 grafico assets/grafico.svg
./bin/ara1317 serve           # http://127.0.0.1:13170
./bin/ara1317 --version
make check                   # tests + chart diff + demo + example
```

El panel es trilingüe (EN por defecto, selector PT/ES con preferencia guardada) y la CLI acepta `--lang en|pt|es` para notas y detalles.

## Formato de entrada

Un array JSON (o `{"records": [...]}`) de registros con `id`, `title`, `type`, `year`, `copies`, `checksumOk`, `metadataFields` y `storages`.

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

## Pruebas

```sh
make test
```

Las pruebas cubren la puntuación del núcleo, la validación, la demostración determinista, el gráfico, la API local y los tres idiomas (diccionarios EN/PT/ES con claves idénticas, selector de idioma con preferencia guardada y los tres README enlazados).

## Privacidad

El servidor escucha solo en `127.0.0.1`. Sin telemetría, sin CDN, sin llamadas externas, cero dependencias: solo la biblioteca estándar. Tus datos se quedan en tu máquina.

## Límites honestos

Esto es un registro y una lista de comprobación, no una herramienta de copias de seguridad: no copia, no calcula hashes ni restaura tus archivos, y una nota no prueba que el archivo aún se abra. Comprueba las sumas con una herramienta real de hash y sigue la regla 3-2-1 (3 copias, 2 medios, 1 fuera de casa) para lo irremplazable.

## Licencia

MIT: consulta [LICENSE](LICENSE).
