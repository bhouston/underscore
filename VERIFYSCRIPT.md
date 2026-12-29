# VerifyScript study of Underscore

This branch adds contracts for a [VerifyScript case study](https://github.com/bhouston/verifyscript/tree/main/studies/expansion). Run the following commands from the project root with the VerifyScript CLI on your path.

```sh
vsc check --isolated modules/identity.js modules/isNull.js modules/isObject.js \
  modules/isUndefined.js modules/random.js modules/tap.js
```

Expect 6 verified functions and zero diagnostics. The checks cover three predicates, identity on strings, tap with a pure callback on integers and random with inclusive endpoints 0 and 1. The undefined check uses the global undefined binding in place of void 0.
