<?php
/**
 * Finish Media — One-Time WordPress Content & Media Exporter
 *
 * Exports all posts, full post_content (raw + rendered), excerpts, slugs,
 * featured images, taxonomies, ACF fields, post meta, and global player settings
 * as a single downloadable JSON file (`finishmedia-wp-export.json`).
 *
 * HOW TO RUN:
 * 1. In WordPress Admin, open Code Snippets (or WPCode) -> Add New PHP Snippet.
 * 2. Paste this file's contents, set to "Run Everywhere", and Activate.
 * 3. While logged in as Administrator, visit:
 *      https://YOUR-LIVE-SITE.com/?fm_export=1
 * 4. Save the downloaded `finishmedia-wp-export.json` into `finishmedia/`.
 * 5. Immediately deactivate and delete this snippet from Code Snippets.
 */

if ( ! defined( 'ABSPATH' ) ) {
    exit;
}

add_action( 'init', function () {
    if ( ! isset( $_GET['fm_export'] ) || $_GET['fm_export'] !== '1' ) {
        return;
    }

    if ( ! is_user_logged_in() || ! current_user_can( 'manage_options' ) ) {
        wp_die( 'Unauthorized. Log in as a WordPress Administrator first.', 'Unauthorized', [ 'response' => 403 ] );
    }

    $post_types = [ 'talent', 'event', 'promotions', 'gallery', 'post', 'page', 'talent_application' ];

    $export = [
        'exported_at' => gmdate( 'c' ),
        'site'        => [
            'name'        => get_option( 'blogname' ),
            'description' => get_option( 'blogdescription' ),
            'url'         => get_option( 'siteurl' ),
            'admin_email' => get_option( 'admin_email' ),
        ],
        'global_player' => [
            'title'     => get_option( 'fm_player_global_title', '' ),
            'artist'    => get_option( 'fm_player_global_artist', '' ),
            'cover_url' => get_option( 'fm_player_global_cover', '' ),
            'src'       => get_option( 'fm_player_global_src', '' ),
        ],
        'content' => [],
    ];

    foreach ( $post_types as $pt ) {
        $posts = get_posts( [
            'post_type'      => $pt,
            'post_status'    => [ 'publish', 'draft', 'future', 'pending', 'private' ],
            'posts_per_page' => -1,
            'orderby'        => 'menu_order date',
            'order'          => 'ASC',
        ] );

        $items = [];
        foreach ( $posts as $post ) {
            // Collect taxonomies & terms (categories, tags, talent_category, etc.)
            $taxonomies = get_object_taxonomies( $pt );
            $terms_map  = [];
            foreach ( $taxonomies as $tax ) {
                $terms = wp_get_post_terms( $post->ID, $tax );
                if ( ! is_wp_error( $terms ) && ! empty( $terms ) ) {
                    $terms_map[ $tax ] = array_map( function ( $t ) {
                        return [
                            'slug' => $t->slug,
                            'name' => $t->name,
                        ];
                    }, $terms );
                }
            }

            // Collect raw postmeta (excluding internal WP lock keys)
            $raw_meta = get_post_meta( $post->ID );
            $meta     = [];
            foreach ( $raw_meta as $key => $values ) {
                if ( in_array( $key, [ '_edit_lock', '_edit_last' ], true ) ) {
                    continue;
                }
                if ( strpos( $key, '_acf' ) === 0 ) {
                    continue;
                }
                $meta[ $key ] = count( $values ) === 1 ? maybe_unserialize( $values[0] ) : array_map( 'maybe_unserialize', $values );
            }

            // Collect ACF fields if ACF is active
            $acf_fields = function_exists( 'get_fields' ) ? ( get_fields( $post->ID ) ?: [] ) : [];

            $items[] = [
                'id'               => $post->ID,
                'slug'             => $post->post_name,
                'title'            => get_the_title( $post->ID ),
                'status'           => $post->post_status,
                'date'             => $post->post_date_gmt ?: $post->post_date,
                'modified'         => $post->post_modified_gmt ?: $post->post_modified,
                'menu_order'       => (int) $post->menu_order,
                'author'           => get_the_author_meta( 'display_name', $post->post_author ),
                'excerpt'          => $post->post_excerpt,
                'content_raw'      => $post->post_content,
                'content_rendered' => apply_filters( 'the_content', $post->post_content ),
                'featured_image'   => get_the_post_thumbnail_url( $post->ID, 'full' ) ?: '',
                'terms'            => $terms_map,
                'acf'              => $acf_fields,
                'meta'             => $meta,
            ];
        }

        $export['content'][ $pt ] = $items;
    }

    nocache_headers();
    header( 'Content-Type: application/json; charset=utf-8' );
    header( 'Content-Disposition: attachment; filename="finishmedia-wp-export.json"' );
    echo wp_json_encode( $export, JSON_PRETTY_PRINT | JSON_UNESCAPED_SLASHES | JSON_UNESCAPED_UNICODE );
    exit;
} );
