# VerifyScript study of Underscore

This branch adds contracts for a [VerifyScript case study](https://github.com/bhouston/verifyscript/tree/main/studies/expansion).

```sh
npm run verify
```

Expect 6 verified functions and zero diagnostics. The checks cover three predicates, identity on strings, tap with a pure callback on integers and random with inclusive endpoints 0 and 1. The undefined check uses the global undefined binding in place of void 0.
