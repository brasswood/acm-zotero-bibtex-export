# ACM Zotero BibTeX Export
## Introduction
The [ACM Reference Format](https://www.acm.org/publications/authors/reference-formatting) defines the bibliography and citation format for papers submitted to ACM venues. The ACM provides `ACM-Reference-Format.bst` as part of their [LaTeX template](https://www.overleaf.com/latex/templates/acm-conference-proceedings-primary-article-template/wbvnghjbzwpc) (it is also available standalone [here](https://github.com/borisveytsman/acmart/blob/primary/ACM-Reference-Format.bst)). This provides the formatting information to BibTeX, which then generates a properly-formatted bibliography from a BibTeX file.

[Zotero](https://www.zotero.org/) is an awesome paper organizer/citation manager. One of its features is that it can export a collection of your saved papers as a BibTeX bibliography using the [Better BibTeX plugin](https://retorque.re/zotero-better-bibtex/).

Unfortunately, generating your BibTeX from Zotero and using `ACM-Reference-Format.bst` to format it does not work out of the box. For many entries, Zotero exports field names which `ACM-Reference-Format.bst` does not expect. For example, Zotero puts the date a website was accessed in the `urldate` field, but `ACM-Reference-Format.bst` expects it to be the `lastaccessed` field.

[Zotero does not plan to cater to the different naming conventions of the many different styles.](https://forums.zotero.org/discussion/comment/434972/#Comment_434972) An easy alternative solution is to use a Better BibTeX [postscript](https://retorque.re/zotero-better-bibtex/exporting/scripting/index.html) to rewrite the field names into the ones `ACM-Reference-Format.bst` uses. Hence, this repository.

## Setup
1. [Install the Better BibTeX plugin](https://retorque.re/zotero-better-bibtex/installation/) if you haven't already

2. In Zotero's menu bar, click Edit > Settings > Better BibTeX

3. Copy/Paste the contents of `postscript.js` into the box that says "postscript."

## Usage
Simply export your library or collection via Better BibTeX. (Note: Choose the BibTeX export, **not** the BibLaTeX export!)

## Issues
**VERIFY THE GENERATED BIBLIOGRAPHY.** Currently, this postscript includes the bare minimum to format my master's thesis bibliography mostly correctly. This means there are likely issues or features that need to be implemented. If you find one, please open an issue or pull request.