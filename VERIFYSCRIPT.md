# VerifyScript study of Underscore

This branch adds contracts for a [VerifyScript case study](https://github.com/bhouston/verifyscript/tree/main/studies/expansion).

```sh
npm run verify
```

Expect 7 verified functions and zero diagnostics. The checks cover four predicates, identity on strings, tap with a pure callback on integers and random with inclusive endpoints 0 and 1. The element check takes an object with a numeric nodeType, null or undefined.
