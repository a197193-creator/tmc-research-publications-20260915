<?php
if (!defined('ABSPATH')) { exit; }
$manifest_path = TMC_PORTAL_DIR.'build/manifest.json';
if (!file_exists($manifest_path)) { $manifest_path = TMC_PORTAL_DIR.'build/.vite/manifest.json'; }
$manifest = file_exists($manifest_path) ? json_decode(file_get_contents($manifest_path), true) : array();
$entry = $manifest['index.html'] ?? null;
if (!$entry) { wp_die('The TMC portal build is missing. Install the complete tested ZIP.'); }
$config = array('assetBase'=>TMC_PORTAL_URL.'build/','portalUrl'=>get_permalink(),'news'=>tmc_portal_snapshot('tmc_news'));
// A newly installed package shows the reviewed static snapshot until approved
// records are published. Managed mode is explicit and can render an empty index.
$managed = get_option('tmc_portal_managed', false);
foreach (array('projects'=>'tmc_project','publications'=>'tmc_publication') as $key=>$type) {
    $records = tmc_portal_snapshot($type);
    if ($records || $managed) { $config[$key] = $records; }
}
foreach ($entry['css'] ?? array() as $index=>$css) {
    wp_enqueue_style('tmc-portal-'.$index, TMC_PORTAL_URL.'build/'.$css, array(), TMC_PORTAL_VERSION);
}
wp_enqueue_style('tmc-portal-fonts', 'https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700&family=Roboto+Slab:wght@400;500;600;700&family=Roboto:wght@300;400;500;600;700&family=Public+Sans:wght@400;500;600;700&display=swap', array(), null);
wp_enqueue_style('tmc-portal-icons', 'https://fonts.googleapis.com/css2?family=Material+Symbols+Outlined:opsz,wght,FILL,GRAD@20..48,100..700,0..1,-50..200', array(), null);
// Keep theme and page-builder style resets out of this standalone template only.
// Leave scripts, the admin bar and the normal theme on all other pages alone.
add_action('wp_print_styles', static function () {
    foreach (wp_styles()->queue as $handle) {
        if (strpos($handle, 'tmc-portal-') !== 0 && !in_array($handle, array('admin-bar', 'dashicons'), true)) {
            wp_dequeue_style($handle);
        }
    }
}, PHP_INT_MAX);
remove_action('wp_head', '_wp_render_title_tag', 1);
?>
<!doctype html><html <?php language_attributes(); ?>><head>
<meta name="tmc-portal-layout" content="<?php echo esc_attr(TMC_PORTAL_VERSION); ?>">
<meta charset="<?php bloginfo('charset'); ?>"><meta name="viewport" content="width=device-width,initial-scale=1">
<title><?php echo esc_html(get_the_title().' | TMC Research & Publications'); ?></title>
<link rel="icon" href="<?php echo esc_url(TMC_PORTAL_URL.'build/favicon.svg'); ?>">
<?php wp_head(); ?>
<style id="tmc-portal-layout-baseline">
html { font-size: 16px !important; line-height: 1.5; direction: ltr; }
body.tmc-research-portal {
    margin: 0; padding: 0; width: 100%; max-width: none;
    color: #333; background: #f0f0f0; font-family: Roboto, sans-serif;
    direction: ltr; text-align: left;
}
body.tmc-research-portal > #root { width: 100%; max-width: none; margin-inline: 0; float: none; }
</style>
</head><body <?php body_class('tmc-research-portal'); ?>>
<?php wp_body_open(); ?><div id="root"></div>
<noscript><p>JavaScript is required to browse the interactive research portal. <a href="https://www.ukm.my/mycohort/ms/penyelidikan-kami/">Open UKM research information</a>.</p></noscript>
<script>window.TmcPortal=<?php echo wp_json_encode($config, JSON_HEX_TAG|JSON_HEX_AMP|JSON_HEX_APOS|JSON_HEX_QUOT); ?>;</script>
<script type="module" src="<?php echo esc_url(TMC_PORTAL_URL.'build/'.$entry['file']); ?>"></script>
<?php wp_footer(); ?></body></html>
