# zotero

## Overview

Organize Zotero references and collections and prepare citations.

## Features

The starter Skill edits one paragraph while keeping names, numbers and quoted text intact.

## Getting started

Enable **Edit prose** in a disposable Area and select it in Chat.

## Examples

Ask “Make this clearer” and provide a sample such as “The lab opens at 9 on Friday.”

## Requirements

Use a compatible Aides build and a disposable workspace for development.

## Permissions

The starter Skill requests no additional file, account or network access.

## Development

Check out [the tools](https://github.com/Aides-Project/components/tree/fb38dca1f923a86fb6eb452a2a873de701b58a26) at the pinned commit.
Set AIDES_COMPONENT_CLI to the absolute path of cli/index.mts in that checkout.
Replace the starter Skill, tests and documentation before distribution.

~~~sh
node "$AIDES_COMPONENT_CLI" validate
node "$AIDES_COMPONENT_CLI" publication check
node --test 'test/**/*.test.{js,mjs,cjs,ts,mts,cts}'
node "$AIDES_COMPONENT_CLI" package
node "$AIDES_COMPONENT_CLI" verify dist/*.zip dist/*.sha256
~~~

Review GitHub About with `node "$AIDES_COMPONENT_CLI" publication about OWNER/comp-zotero`.
An authorized creator can append `--apply` to fill a blank description.
Move user changes from Unreleased to the manifest version in [the changelog](CHANGELOG.md).
Run `publication check --version X.Y.Z` before requesting a matching protected tag.

## Contributing

Follow the [contribution guide](CONTRIBUTING.md) and use synthetic data.

## License

[MIT](LICENSE)
