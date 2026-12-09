# Legal Information Assistant

Legal Information Assistant is a 100% standalone, offline-capable Indian legal awareness web application inspired by NyayGuru. It provides plain-language statutory summaries, highlighted legal citations, step-by-step citizen action guides, and multilingual support (**English, Hinglish, and Kannada**) with zero external API key dependencies.

## Features
- **Zero External API Dependencies:** Built-in client-side BM25/TF-IDF + N-gram legal query engine with IPC-to-BNS / CrPC-to-BNSS synonym expansion.
- **5 Core Indian Legal Domains:**
  1. Constitutional Rights (Articles 14, 19, 21, 22, 32, 226 & RTI Act 2005)
  2. Criminal & BNS Procedure (BNS 2023 & BNSS 2023, Zero FIR, Defamation Sec 356, Snatching Sec 304, Cheating Sec 318)
  3. Consumer Protection (CPA 2019, E-Daakhil, E-Commerce Rules 2020)
  4. Cyber Law & IT Act (IT Act 2000 Sec 66C/66D/66E/67, Helpline 1930, RBI Zero-Liability)
  5. Tenant & Property Rights (Transfer of Property Act 1882, Model Tenancy Act 2021, RERA 2016)
- **Viva-Ready Modals:** Interactive *Indian Acts & Statutes* reference library and *System Architecture* NLP pipeline diagram.

## Running Locally
```bash
python server.py
```
Then open **http://localhost:8080** in your browser.
