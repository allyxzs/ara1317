import type { ArchiveRecord } from "./core.ts";

// Fixed fictional demo data (reference date 2026-12-17), fully offline.
export const DEMO: ArchiveRecord[] = [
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
];
