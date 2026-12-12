# sha-256-git-test

A scratch repository for testing Git's SHA-256 object format with GitHub.

Check the object format of a clone with:

```sh
git rev-parse --show-object-format   # prints: sha256
```

Commit and object IDs in this repository are 64 hex characters long, not the 40 used by SHA-1.
