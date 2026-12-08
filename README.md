# ScholarFlow Pro

Created by **Gabriel Chiazor Unomah**.

I built ScholarFlow Pro while applying for scholarships and graduate programmes. Each portal asked for my degree, GPA and referee contacts again. This extension lets you save those details once, see which fields match on the current page, and choose what to fill.

![ScholarFlow Pro launch poster showing a saved student profile filling an application form](assets/scholarflow-launch.webp)

## Install in Chrome or Edge

1. On GitHub, choose **Code → Download ZIP** and extract the archive.
2. Open `chrome://extensions` or `edge://extensions`, enable **Developer mode**, and choose **Load unpacked**.
3. Select the extracted folder containing `manifest.json`. Keep that folder on your computer.
4. Open ScholarFlow Pro from the Extensions menu. Choose **Master profile**, enter the details you want to reuse, and click **Save profile**.

## Fill an application

Open an application page and choose **Scan current page**. Review the proposed field and value for each match. Change the selection or choose **Leave untouched**, then click **Fill selected fields**. Review the portal and scan again after moving to the next page. Essays, uploads and submission are manual. Some custom controls and embedded forms may require manual entry.

The **Dashboard** includes an application tracker, a document checklist and an answer bank. The extension stores records in your browser. Fields you choose to fill become available to the destination website. Exported backups contain readable personal data. Keep your backups private.

## Work on the project

Fork the repository and clone your fork. Load its directory as the unpacked extension. The extension runs directly from source with no build step.

- Edit `schema.js` to add a profile field or a new label that portals use.
- Edit `pro-engine.js` to change how the scanner recognizes and fills controls.
- Run `node test-pro.cjs` to check matching, review-before-fill, and empty profile defaults.
- For a manual check, run `python -m http.server 8000 --bind 127.0.0.1` from the repository and open `http://127.0.0.1:8000/test-form.html`. Save a fictional profile, scan the practice form, and check which values the extension proposes.

Contributions are welcome. For a missed field, open an issue with the field label and a fictional example. For a code change, open a pull request describing what changed and how you tested it.

## License

MIT. See [LICENSE](LICENSE).

## Version 2.1: profile and matching upgrade

The master profile now has grouped sections, search, a populated-field counter, a missing-fields filter and multiline research/experience fields. Import accepts a plain profile JSON or a full backup's profile object. Import merges nonempty known fields; when values conflict, choose incoming values or fill blanks only. Nothing is saved until you review and click Save. Unknown or blank incoming fields do not erase saved details.

The scanner recognizes additional common academic field labels, numbered referee fieldsets, secondary-school fieldsets and selected dropdown variants. Ambiguous fields remain manual or require review. It does not automatically fill passwords, IDs, essays, declarations, uploads or submit forms. Custom widgets, iframes, institution-specific eligibility and dynamic forms remain limitations. Formal degree award and academic completion are distinct; do not substitute one for the other. The public profile defaults remain blank. Never commit exported personal JSON or full dashboard backups. Back up your browser profile before reloading; update the existing unpacked folder in place to retain extension storage where possible.

Run `node test-pro.cjs` for mock-DOM regression tests. Browser interaction on real application sites is a separate manual verification step.

Referee slots are treated as identity groups when merging: replacing a different named referee clears the previous person's contact fields, while a fill-blanks-only import skips conflicting referee slots. Review all referee identities, contact details and permission to nominate before using them.
