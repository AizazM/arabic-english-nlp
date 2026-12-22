# Arabic NLP & Conversational AI Platform — NLP Explorer

Arabic text normalization, mixed-script detection, sentiment evidence, and document matching.

## Provenance

New portfolio demonstration inspired by the project category in Aizaz Muhammad’s CV. This is not the original employer or client implementation. All included examples are synthetic. No employer documents, private datasets, credentials, production models, or CV performance claims are included.

## Run

Requires Node.js 22 or newer. No installation, API key, external model, or paid service is needed.

```sh
node server.mjs
```

Open http://127.0.0.1:3000, edit the sample JSON, and select **Run pipeline**. Run projects separately or assign distinct PORT environment variables. The server binds to localhost by default. It has no authentication and is intended for local demonstrations.

## How it works

Unicode normalization folds Arabic alef variants, removes diacritics and tatweel, and normalizes alef maqsura. A small bilingual sentiment lexicon handles limited local negation. Jaccard token overlap retrieves matching passages with provenance.

## API

- GET /health — readiness response
- GET /api/sample — title and runnable sample request
- POST /api/run — submit the sample’s input object with Content-Type: application/json

Invalid inputs return 400; unsupported content types return 415; bodies over 256 KiB return 413. Browser requests from other origins return 403. Inputs and results remain in memory and are not written to disk.

## Test

```sh
node --test
```

Domain tests cover core behavior and edge cases. HTTP integration tests cover sample execution, malformed JSON, content type, request limits, and cross-origin rejection. GitHub Actions runs the suite on Node.js 22.

## Docker

```sh
docker build -t arabic-english-nlp .
docker run --rm -p 127.0.0.1:3000:3000 arabic-english-nlp
```

The container runs as a non-root user. Docker builds have not been verified locally.

## Scope and limitations

No fine-tuned model, named entity recognition, translation, speech, generative conversation, or cross-language semantic retrieval is implemented. Script labels are not language identification. Sentiment is a tiny illustrative baseline and does not reliably cover dialect or sarcasm.

The CV lists Python and specialized AI frameworks. This new implementation uses Node.js and explicit local algorithms so it can run in the available environment without credentials. No production-readiness or benchmark claim is made.

## Further development

Add evaluated Arabic-English embeddings, a licensed pretrained model, labeled dialect benchmarks, entity recognition, and grounded conversation with cited evidence.
