# VerifyScript study of Underscore

This branch adds contracts to the source for a [VerifyScript case study](https://github.com/bhouston/verifyscript/tree/main/studies/expansion). Run the following commands from the project root with the VerifyScript CLI on your path.

```sh
vsc check --isolated modules/isNull.js modules/isObject.js modules/identity.js
```

Expect 3 verified functions and zero diagnostics. The checks cover null and object classification on unknown values, plus identity on strings. They exclude the chaining API.
