<?php
if (!defined('ABSPATH')) { exit; }

// Only the exact prior English fields may be replaced. These fingerprints are
// from the public project text at aaf9164, keyed by Sheet1 row and field.
function tmc_portal_copy_revision(&$record, $seed, &$review) {
    static $previous = array(
        2 => array('description'=>'04bdee4dfb5960704f8877829069048d8c478581a63e7424ce6db48463864eb7'),
        8 => array('title'=>'4332802f4b92cc9c0e683dc798d02406660d2f780edc4a5e8e2e9eb7f84d90f0', 'description'=>'8c3c28e45b4a7108b8c7517839906da20de9cc89771c48c9924ab1dd275a55d3'),
        9 => array('title'=>'4534c96db1947a2177e837cd4f404a7a376708416a346231f9e29406b3c89992', 'description'=>'3b40a051729ef2e9ad23b0ba73dccc7d77b3ab65ecf18797ef75f5bb849b1c08'),
        10 => array('title'=>'ac167f4f7f4140b2d34af52e5725a3ed033d5c21709cd01b46ae5d9614df2ac1', 'description'=>'81c0ff6ba8b09a987dacab7db3b35715e5d185c18b90c7247ffbf9d1fb1babf7'),
        20 => array('title'=>'2a13029b721d1eebe33c528205ae67a925b75d0be5e32a86486d567905d8fba4'),
        21 => array('title'=>'93130bdb6d373cde79bb4c8f858d33197e5a607500a9faabbcbe311f2577fc52'),
        22 => array('title'=>'c415ac4594a4b272a8df25f13117e89208eb68eb2abf91c768ab009c116b94b1'),
        23 => array('title'=>'78e35bd1bc137defd58d8bb9109772af02cb5100f0427b762f228c2749990150'),
        24 => array('title'=>'db3f73e5c2cd68a7966779574f22a84b310292ba5450675d40fda9736034708b'),
        25 => array('title'=>'7ee284948180f0c8ff67b3ff3f7e5d05b2331b8512605498c5996d32547896bb'),
        26 => array('title'=>'41dbe83ad511c4118602fc47c4d59a0820f45ba756ea424a3a05d8ae929e79f9'),
        27 => array('title'=>'c401dabee815f574043a4f861243337edb01512bb100580b684650de1f7e3db3'),
        28 => array('title'=>'527a14e3f58b3e58d90dd172aec45c2b4e031902c49aea769f80a503bf321b34'),
        29 => array('title'=>'0f239f3b97e597f701bb4472d08d28ddaee83d0c414517b0779bc9f016f64e2a'),
        30 => array('title'=>'4ab1ac8c04eaaf15562b546e5ac0d77d64c1323f1e339c5ff6f0ec78648e2ad9'),
        31 => array('title'=>'f61b6e081801d0ac525e461ba44b455497dba33373c3a17e47c357101b72646c'),
        58 => array('description'=>'1a0448e8380f4c5d022371aed8a01bcd87ba7b29ad81579f6776799092fe78ef'),
        78 => array('description'=>'7b09a387e62e492b5ab15fa63d163aab0ccd3bbcea028567170df9033e34f057'),
    );
    $row = $seed['sourceRow'];
    foreach (array('title', 'description', 'collaborators') as $key) {
        if (empty($seed[$key])) { continue; }
        $value = $record[$key] ?? '';
        $bm = $key.'Bm';
        if ($value !== $seed[$key]) {
            if (!isset($previous[$row][$key]) || hash('sha256', $value) !== $previous[$row][$key]) {
                $review[] = "row $row $key";
                continue;
            }
            $record[$key] = $seed[$key];
        }
        if (empty($record[$bm])) {
            $record[$bm] = $seed[$bm];
        } elseif ($record[$bm] !== $seed[$bm]) {
            $review[] = "row $row $bm";
        }
    }
}

// Never create a post or switch the site into managed mode during an update.
function tmc_portal_revise_projects($apply = false) {
    if (!current_user_can('manage_options')) { return array(); }
    $seed = json_decode(file_get_contents(TMC_PORTAL_DIR.'seed.json'), true);
    if (empty($seed['projects'])) { return array('Package' => 'Error reading the project seed.'); }
    $result = array();
    foreach ($seed['projects'] as $project) {
        $id = $project['id'];
        $posts = get_posts(array('post_type'=>'tmc_project', 'post_status'=>array_values(get_post_stati()),
            'numberposts'=>2, 'meta_key'=>'_tmc_source_id', 'meta_value'=>$id));
        if (!$posts) { continue; }
        $post = $posts[0];
        if (count($posts) !== 1 || !in_array($post->post_status, array('draft','pending','private','publish'), true)
            || !current_user_can('edit_post', $post->ID)) {
            $result[$id] = 'Skipped. Check duplicate IDs, status or access.';
            continue;
        }
        $original = get_post_meta($post->ID, '_tmc_record', true);
        if (!is_array($original) || ($original['sourceRow'] ?? null) != $project['sourceRow']
            || ($original['id'] ?? '') !== $id) {
            $result[$id] = 'Skipped. Check source row and record ID.';
            continue;
        }
        $review = array();
        $record = $original;
        // The editor, not an old copy in post meta, owns the main title and text.
        $record['title'] = $post->post_title;
        $record['description'] = $post->post_content;
        tmc_portal_copy_revision($record, $project, $review);
        $components = $record['subProjects'] ?? array();
        $rows = array_column($components, 'sourceRow');
        foreach ($project['subProjects'] ?? array() as $component) {
            $row = $component['sourceRow'];
            $indices = array_keys($rows, $row);
            if (count($indices) !== 1 || count($rows) !== count($components)) {
                $review[] = "check component row $row";
                continue;
            }
            tmc_portal_copy_revision($record['subProjects'][$indices[0]], $component, $review);
        }
        $edit = array('ID'=>$post->ID);
        if ($post->post_content !== $record['description']) { $edit['post_content'] = $record['description']; }
        if ($post->post_title !== $record['title']) { $edit['post_title'] = $record['title']; }
        // Keep edited fields exactly as stored when they were outside this revision.
        foreach (array('title','description') as $field) {
            if ($record[$field] !== $project[$field]) { $record[$field] = $original[$field] ?? ''; }
        }
        $changed = count($edit) > 1 || $record !== $original;
        $result[$id] = $changed ? 'Ready to update.' : 'No changes.';
        if ($apply && $changed) {
            if (count($edit) > 1 && is_wp_error(wp_update_post(wp_slash($edit), true))) {
                $result[$id] = 'Error updating the post. Review before retrying.';
                continue;
            }
            if ($record !== $original && !update_post_meta($post->ID, '_tmc_record', wp_slash($record), $original)) {
                $result[$id] = 'Error updating metadata. Check for concurrent edits and review the post.';
                continue;
            }
            $result[$id] = 'Updated.';
        }
        if ($review) { $result[$id] .= ' Preserved for review: '.implode(', ', $review).'.'; }
    }
    return $result;
}

function tmc_portal_revision_panel() {
    $apply = isset($_POST['tmc_apply_revision']);
    if ($apply) { check_admin_referer('tmc_project_revision'); }
    $rows = tmc_portal_revise_projects($apply);
    echo '<h2>Project revisions · 29 December 2026</h2>';
    echo '<p>Preview of existing imports. Fills missing Bahasa Melayu fields and updates matching prior English wording only. Local edits, publication records and publication status are preserved. Back up files and database before applying.</p>';
    if (!$rows) {
        echo '<p>No matching project imports. The bundled preview needs no import or update.</p>';
        return;
    }
    echo '<ul>';
    foreach ($rows as $id => $message) {
        echo '<li><strong>'.esc_html($id).'</strong> '.esc_html($message).'</li>';
    }
    echo '</ul><form method="post">';
    wp_nonce_field('tmc_project_revision');
    submit_button('Apply project revisions', 'primary', 'tmc_apply_revision');
    echo '</form>';
}
