# Vasquez Research — Math Verification Lab

Static GitHub Pages research tools. Repository integration is not evidence of live deployment parity.

- **Exact Algebra:** bounded univariate integer polynomial identities, exact witnesses and independent offline Python replay.
- **Bivariate beta:** separate ASCII-only integer polynomial checker in x and y, syntactic bidegree (8,8), independent report replay. See [interface](bivariate.html) and [engine contract](experimental/README.md).
- **Manuscript audit:** source-anchored inventory and heuristic review prompts, not proof or peer review.
- **Formal request beta:** local Lean request packages only; no kernel execution, certificate issuance or billing.
- **External evidence reader:** untrusted read-only reports; no authentication, manuscript correspondence or independent Lean execution.
- **Research guards and citation assistance:** bounded review prompts, not mathematical verdicts. Optional DOI lookup sends only the submitted DOI to external services.

## Validation

Run from the repository root:

```sh
node --test math-lab/test_*.mjs
node --test math-lab/experimental/test_bivariate.mjs
python3 -m unittest discover -s math-lab/experimental -p 'test_replay.py' -v
python3 tests/test_math_lab_bivariate_browser.py
python3 -m http.server 8765 --bind 127.0.0.1
```

Open http://127.0.0.1:8765/math-lab/. The browser test requires installed Chrome; absent browser or timeout is not PASS. Consult CI for revision-specific validation; historical test counts are not current receipts.

Univariate replay remains separate:

```sh
python3 math-lab/replay_casebook.py /path/to/review-casebook.json --checker /path/to/urf-textbook/tools/math_audit.py --receipt /path/to/new-replay-receipt.json
```

Read [the protocol](../docs/MATH_LAB_PROTOCOL.md) for trust boundaries and promotion gates. Browser reports are not Lean proofs. A digest is not an authenticated certificate. Resource refusal is not mathematical refutation.

## Privacy and public-source boundary

Mathematical source is processed locally; exports may contain unpublished equations or source references. Review before sharing. Browser-delivered code is public; never publish private checker implementations, manuscripts, tokens or proprietary research in this repository. See [private code boundary](PRIVATE_CODE_BOUNDARY.md). No server-side proof service is connected.
