/* Copyright 2026 Andrew Riachi
 *
 * This program is free software: you can redistribute it and/or modify
 * it under the terms of the GNU General Public License as published by
 * the Free Software Foundation, version 3 only.
 *
 * This program is distributed in the hope that it will be useful,
 * but WITHOUT ANY WARRANTY; without even the implied warranty of
 * MERCHANTABILITY or FITNESS FOR A PARTICULAR PURPOSE. See the
 * GNU General Public License for more details.
 *
 * You should have received a copy of the GNU General Public License
 * along with this program. If not, see <https://www.gnu.org/licenses/>.
 */
if (Translator.BetterBibTeX) {
    switch (zotero.itemType) {
        case "webpage":
        case "blogPost":
        case "forumPost":
            formatOnline();
            break;
        case "thesis":
            // tex.add({ name: "publisher", value: zotero.publisher });
            // tex.remove("school");
            tex.add({ name: "note", value: zotero.extra });
            tex.remove("annotation");
            break;
        case "document":
            if (zotero.url) {
                formatOnline();
            }
            break;
        case "computerProgram":
            tex.entrytype = "ArtifactSoftware";
            fixUrlDate();
            tex.add({ name: "url", value: zotero.url });
            break;
        case "journalArticle":
            // https://www.acm.org/publications/authors/reference-formatting
            // suggests that enumerated articles should include the number
            // of pages and not include the page range, while paginated articles
            // should include the page range and not the number of pages.
            // https://www.acm.org/publications/authors/bibtex-formatting
            // suggests that enumerated articles should not include the number
            // of pages or page range, and paginated articles should include
            // both the number of pages and the page range.
            // I'm going to go with the first link.

            // NOTE: If using the "Journal Article" type in Zotero, you will
            // have to edit the bibtex file yourself to get the issue_date,
            // acmid, publisher, address, and keywords fields as shown in
            // https://www.acm.org/publications/authors/bibtex-formatting
            // Although it looks like those fields may not actually be needed,
            // judging by the reference-formatting page.
            if (zotero.pages.includes(":")) {
                // Enumerated article
                tex.add({ name: "url", value: zotero.url });
                // THIS IS AN EN-DASH
                const match = zotero.pages.match(/(\d*):(\d*)–\1:(\d*)/);
                const articleno = match[1];
                tex.add({ name: "articleno", value: articleno });
                const numPages = parseInt(match[3]) - parseInt(match[2]);
                tex.add({ name: "numpages", value: numPages });
                tex.remove("pages");
            }
            else {
                // again, missing issue_date, acmid, publisher, address, and keywords.
            }
            break;
        case "videoRecording":
            // not implementing the @inproceedings example from ACM yet.
            if (zotero.url) {
                // Source: https://portalparts.acm.org/hippo/latex_templates/acmart-primary.zip (the one published August 28, 2025)
                // The pdf guide says to use @online, but the bst file doesn't put "Video" unless the type is @misc.
                tex.entrytype = "misc";
                const day = new Date(zotero.date).getUTCDate();
                tex.add({ name: "day", value: day })
                tex.add({ name: "url", value: zotero.url });
                fixUrlDate();
                tex.add({ name: "howpublished", value: "Video" });
            }
            break;
        case "conferencePaper":
            fixUrlDate();
            tex.add({ name: "url", value: zotero.url });
            tex.add({ name: "numpages", value: zotero.numPages });
            // missing acmid, location, date(s) of conference
            break;
    }
}

function formatOnline() {
    tex.entrytype = "online";
    fixUrlDate();
    tex.add({ name: "url", value: zotero.url });
    tex.remove("howpublished");
}

function fixUrlDate() {
    if (zotero.accessDate) {
        // I think it is safe to assume the accessDate field will have the format
        // YYYY-MM-DD[THH:MM:SSZ]
        const date = new Date(zotero.accessDate);
        const lastaccessed = date.toLocaleString("en-US", { dateStyle: "long", timeZone: "UTC" }); // Is using UTC here correct??? I think so.
        tex.add({ name: "lastaccessed", value: lastaccessed });
        tex.remove("urldate");
    }
}