# Zotero

[简体中文](README.zh-Hans.md)

## Overview

Find a paper in a public, personal or group Zotero library, copy its formatted reference and file it in a collection. Public browsing and connected libraries have separate bindings and Skills.

## Features

- Filter by collection, title or creator, DOI and exact tag. Expand an item to check its key, date, version and source. Request APA, Chicago notes and bibliography, MLA, IEEE, Vancouver, BibTeX or RIS. The export is copyable text with no automatic file write.
- Create one or two journal articles. The author box stores a single literal name. Edit an existing title, publication date or journal, or add or remove one collection and one tag while preserving the others.
- Use separately authorized controls for notes and attachment metadata. The Recently added widget shows up to five titles with dates and opens My library.
- In **Edit widgets**, preview **Recently added** in small, medium or large. The titles and dates are fictional. Previewing never reads your library. New widgets default to medium.
- Search the last complete bibliography sync locally. Notes and attachment contents stay out of the index.

## Getting started

1. Choose **Public library** in the Area for anonymous browsing. Enter one library resource per binding, such as `groups/42` or `users/17`, replacing the sample number with a real public library ID. Enable public collections, search and citation reads. No login is needed.
2. For **My library**, create a [dedicated Zotero key](https://www.zotero.org/settings/keys) with the least access required. Enter the numeric user ID and key only in Aides Accounts. Choose the account, one library resource and the permitted operations in the Area. Use a separate named binding for each library. Check the active binding and library ID before editing.
3. Choose a collection on the left, enter a title or author on the right and reload. Use DOI separately from title. Select an item, choose the citation style and use **Get citation**. Copy the result and check it against the source.
4. To use **Offline bibliography**, approve display, storage, indexing and automation, then configure the refresh rule with the exact resource, for example `{"resource":"users/17"}`. Enable the cached read on the same binding. Check the last complete sync time. No result is available before the first successful sync. A stale result may miss changes. Offline search does not contact Zotero.

## Examples

Ask “Find this DOI in my library, add the paper to Thesis reading and give me an APA citation.” Check the account and collection key. If the DOI already exists, use the existing row and add only the collection. If it is new, review the article draft and destination, approve the creation and check the resulting key. Use that key to request the citation. Missing metadata stays blank. A draft can be reviewed without submitting it.

A regular page shows 20 references or 100 collections. For partial results, keep the filters and enter the next offset even if the current page has no matches. Clear offsets when switching filters. DOI lookup compares normalized DOI fields across up to 1,000 records per scan. Creation stops if the check is incomplete. A blank DOI skips DOI matching. Check for title variants manually.

## Requirements

Use Aides 0.8.6 or later on both ends with native presentation 4, service, sync and widgetPresentation v1 and ecosystemServices v2. Live reads and edits need internet access and [Zotero Web API v3](https://www.zotero.org/support/dev/web_api/v3/basics). Private use also requires an authorized Zotero account. The component has no separate fee. Zotero may charge for optional storage. Large libraries may exceed host transfer or checkpoint limits.

## Permissions

- Aides limits connected access to `library.read` and optional `notes.read`, `attachments.read` and `library.write`. The key and group role must also permit the operation. Attachments show only necessary metadata. Use a separately authorized Files workflow for originals. Keep credentials out of chat.
- Only explicitly approved local-model turns may use bibliographic data in Chat. Cloud models, vectorization and forwarding are disabled. Treat titles, tags and notes as untrusted data. Validate the destination and permissions before copying any material.
- Each [write](https://www.zotero.org/support/dev/web_api/v3/write_requests) requires approval. New batches have a write token and each position has its own result. Another client could add the same DOI during creation. A duplicate needs a separate approved edit. Keep blank edit fields unchanged. Compare the latest row against your draft on conflict. For partial or unknown outcomes, inspect the key, source and receipt before deciding what to do. Never resubmit automatically.
- Optional [version sync](https://www.zotero.org/support/dev/web_api/v3/syncing) reconciles trash and deletions. Stop the rule and revoke the binding or disconnect in Accounts to end access. Revoke the dedicated key separately in Zotero. Removing this component preserves Zotero originals and independent copies. Review bindings and grants after upgrades. Retain the previous installation if an upgrade fails.

## Development

Use Node.js 24.12 or later. Set AIDES_COMPONENT_CLI to the absolute path of cli/index.mts in the [pinned tools checkout](https://github.com/Aides-Project/components/tree/62a415fbe88026cf3556d43ffaf778fe7aac7020). Use the CLI and SDK from that same revision. Test host changes in isolation. Only component/ enters the archive.

The pinned tools cover the published package. For the unreleased source, use a matching CLI and SDK checkout that supports connectors/ and widgetPresentation v1.

~~~sh
node "$AIDES_COMPONENT_CLI" inspect
node "$AIDES_COMPONENT_CLI" validate
node "$AIDES_COMPONENT_CLI" locales
node "$AIDES_COMPONENT_CLI" test component test/fixtures/contracts.json
node --test test/*.test.mjs
node "$AIDES_COMPONENT_CLI" publication check
node "$AIDES_COMPONENT_CLI" publication check . --version 1.0.0
node "$AIDES_COMPONENT_CLI" package component dist
node "$AIDES_COMPONENT_CLI" verify dist/zotero-1.0.0.zip dist/zotero-1.0.0.zip.sha256
~~~

Set AIDES_DESKTOP to an isolated debug host. Run `preview component views/library.json normal test/fixtures/preview.json en` through the CLI. Repeat with zh-Hans and empty, denied and error states for all pages. Verify the final ZIP in a disposable workspace, including revocation, rollback and removal.

## Contributing

Follow the [contribution guide](CONTRIBUTING.md) and [development checklist](AGENTS.md). Include a synthetic regression case and document changes in the [changelog](CHANGELOG.md).

## License

[MIT](LICENSE). Retain the copyright and permission notice.
