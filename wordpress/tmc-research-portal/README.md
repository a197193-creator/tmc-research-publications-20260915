# TMC Research Portal 1.1.0

Prepared 29 December 2026 for UKM review. The public /malaysiancohort/test/ page used the TMC Research Portal template (page 328), layout marker 1.0.3 and the bundled project and publication lists when inspected. Confirm the current state in WordPress before replacing files. Keep the same plugin path, page ID, template and slug. Do not change the homepage or menus.

## Existing UKM installation

1. Make a tested backup of the database and original files outside the public web root. Record the active plugin, template, content totals, permissions, cache and activation scope. Rehearse on a private copy. Compare any local plugin customisations with the package before switching.
2. Stage the complete extracted folder outside the active plugin path. Verify the main PHP file, project-revisions.php, portal-template.php, seed.json, build/manifest.json, build/.vite/manifest.json, assets, documents and cohort directory. The visible manifest covers file managers that omit hidden folders.
3. During a maintenance window, swap the complete folder into wp-content/plugins/tmc-research-portal. Keep the old copy outside the plugin directory and web root. Do not overlay old files or activate both copies. Confirm the same plugin is active. Purge only the review page cache.
4. If the page uses bundled data, no import is needed. Never publish drafts just to update the preview. Publishing a project or publication enables managed mode for both lists. The main import creates missing drafts and skips existing IDs.
5. For existing imports, open Tools → TMC Research Import. Check the revision preview against a backup. Apply project revisions only if intended. This updates existing projects by source ID and component row, fills missing Malay text and replaces recognised old English text. Review any locally edited fields, duplicates, skipped or missing rows manually. Do not recreate, publish or delete records. Reopen the preview to check for pending changes.
6. In TMC Projects, use the editor for English and the Bahasa Melayu fields for translated titles, descriptions, collaborators and components. Review both languages together. This revision leaves publication and news records alone.
7. Verify both languages, study details, navigation, searches, filters, original article links, images, PDFs and the Introduction return link at the same URL. Verify managed lists against their approved pre-update inventory. Keep current counts withheld. Check other pages using this plugin.
8. To roll back, restore the original folder at the same path and activation scope. Restore changed project posts and metadata from the matching backup with UKM IT. Preserve any intervening edits. Purge the review cache and verify the prior version. Retain all backups until removal is expressly approved.

## New disposable test site only

Install the ZIP as a plugin and assign the TMC Research Portal template to a test page. Tools → TMC Research Import → Import snapshot as drafts creates 22 projects and 68 distinct publications on an empty installation. Review before publishing. Never run the repository test blueprint on a real site. It publishes fixture records and changes the local homepage.

The historical public information collection is a static snapshot. The plugin does not synchronise legacy news, media or staff records. Installation on UKM infrastructure requires administrator approval and testing.
