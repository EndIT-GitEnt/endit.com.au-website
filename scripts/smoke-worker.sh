#!/usr/bin/env bash
set -euo pipefail

origin=http://127.0.0.1:8787
temp_dir=$(mktemp -d)
WRANGLER_SEND_METRICS=false bun run wrangler dev \
    --local --ip 127.0.0.1 --port 8787 --config .output/server/wrangler.json \
    >"$temp_dir/worker.log" 2>&1 &
worker_pid=$!
cleanup() {
    if [ "$?" -ne 0 ]; then
        cat "$temp_dir/worker.log"
    fi
    kill "$worker_pid" 2>/dev/null || true
    wait "$worker_pid" 2>/dev/null || true
    rm -rf -- "$temp_dir"
}
trap cleanup EXIT

curl --fail --silent --show-error --retry 25 --retry-connrefused --retry-delay 1 \
    --max-time 5 "$origin/" -o "$temp_dir/home.html"
kill -0 "$worker_pid"
grep -Eq '<title>[^<]+</title>' "$temp_dir/home.html"
grep -Eq '<main([[:space:]]|>)' "$temp_dir/home.html"

curl --fail --silent --show-error --max-time 5 "$origin/robots.txt" -o "$temp_dir/robots.txt"
grep -Fxq 'Sitemap: https://endit.com.au/sitemap.xml' "$temp_dir/robots.txt"
curl --fail --silent --show-error --max-time 5 "$origin/sitemap.xml" -o "$temp_dir/sitemap.xml"
grep -Fq '<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">' "$temp_dir/sitemap.xml"
for route in / /apps /privacy /support /terms \
    /apps/pocket-key-manager{,/privacy,/support,/terms} \
    /apps/mini-rent-ledger{,/privacy,/support,/terms}; do
    grep -Fq "<loc>https://endit.com.au$route</loc>" "$temp_dir/sitemap.xml"
done

for route in \
    /apps /apps/pocket-key-manager /apps/pocket-key-manager/privacy \
    /apps/pocket-key-manager/terms /apps/pocket-key-manager/support \
    /privacy /terms /support; do
    curl --fail --silent --show-error --max-time 5 "$origin$route" -o "$temp_dir/page.html"
    grep -Eq '<title>[^<]+</title>' "$temp_dir/page.html"
done

mrl_route=/apps/mini-rent-ledger
mrl_support_route=$mrl_route/support
mrl_assets=/assets/app/mini_rent_ledger/web
mrl_screenshots=/assets/app/mini_rent_ledger/screenshots
pkm_screenshots=/assets/app/pocket_key_manager/screenshots
pkm_video_poster=/assets/app/pocket_key_manager/web/pkm-walkthrough-poster.jpg
pkm_sharing_image=/assets/app/pocket_key_manager/web/pkm-social-share-1200x630.jpg
sharing_image=https://endit.com.au$mrl_assets/mrl-social-share-1200x630.jpg
test "$(grep -Fo "href=\"$mrl_route\"" "$temp_dir/home.html" | wc -l)" -ge 2
test "$(grep -Fo "src=\"$pkm_screenshots/" "$temp_dir/home.html" | wc -l)" -eq 2
test "$(grep -Fo "src=\"$mrl_screenshots/" "$temp_dir/home.html" | wc -l)" -eq 2
for thumbnail in "$pkm_screenshots/"{dashboard,keys}-thumbnail.webp \
    "$mrl_screenshots/"{overdue-rent,rent-ledger}-thumbnail.webp; do
    grep -Fq "src=\"$thumbnail\"" "$temp_dir/home.html"
    curl --fail --silent --show-error --max-time 5 "$origin$thumbnail" -o "$temp_dir/asset"
    test -s "$temp_dir/asset"
done
curl --fail --silent --show-error --max-time 5 "$origin/apps" -o "$temp_dir/apps.html"
test "$(grep -Fo "href=\"$mrl_route\"" "$temp_dir/apps.html" | wc -l)" -ge 2
curl --fail --silent --show-error --max-time 5 "$origin$mrl_route" -o "$temp_dir/mrl.html"
grep -Fq 'Coming soon on Android and iOS' "$temp_dir/mrl.html"
grep -Fq 'See Mini Rent Ledger in action' "$temp_dir/mrl.html"
test "$(grep -Fo "src=\"$mrl_screenshots/" "$temp_dir/mrl.html" | wc -l)" -eq 5
grep -Fq 'href="https://www.youtube.com/watch?v=wsINtW__nAo"' "$temp_dir/mrl.html"
if grep -Fq 'src="https://www.youtube-nocookie.com/embed/' "$temp_dir/mrl.html"; then
    printf 'The Mini Rent Ledger video loads before playback is requested.\n' >&2
    exit 1
fi
grep -Fq 'Eligible device backups may include the ledger' "$temp_dir/mrl.html"
grep -Fq 'href="#privacy-overview"' "$temp_dir/mrl.html"
grep -Fq 'id="privacy-overview"' "$temp_dir/mrl.html"
test "$(grep -Fo "href=\"$mrl_support_route\"" "$temp_dir/mrl.html" | wc -l)" -ge 2
grep -Fq "property=\"og:image\" content=\"$sharing_image\"" "$temp_dir/mrl.html"
grep -Fq "name=\"twitter:image\" content=\"$sharing_image\"" "$temp_dir/mrl.html"

curl --fail --silent --show-error --max-time 5 "$origin/apps/pocket-key-manager" -o "$temp_dir/pkm.html"
grep -Fq 'Play preview' "$temp_dir/pkm.html"
grep -Fq 'href="https://www.youtube.com/watch?v=sauOxhaiyBU"' "$temp_dir/pkm.html"
grep -Fq "src=\"$pkm_video_poster\"" "$temp_dir/pkm.html"
grep -Fq "property=\"og:image\" content=\"https://endit.com.au$pkm_sharing_image\"" "$temp_dir/pkm.html"
grep -Fq "name=\"twitter:image\" content=\"https://endit.com.au$pkm_sharing_image\"" "$temp_dir/pkm.html"
curl --fail --silent --show-error --max-time 5 "$origin$pkm_sharing_image" -o "$temp_dir/asset"
test -s "$temp_dir/asset"
if grep -Fq 'src="https://www.youtube-nocookie.com/embed/' "$temp_dir/pkm.html"; then
    printf 'The Pocket Key Manager video loads before playback is requested.\n' >&2
    exit 1
fi
test "$(grep -Fo "src=\"$pkm_screenshots/" "$temp_dir/pkm.html" | wc -l)" -eq 5
curl --fail --silent --show-error --max-time 5 "$origin$pkm_video_poster" -o "$temp_dir/asset"
test -s "$temp_dir/asset"

curl --fail --silent --show-error --max-time 5 "$origin/support" -o "$temp_dir/support.html"
test "$(grep -Fo "href=\"$mrl_support_route\"" "$temp_dir/support.html" | wc -l)" -ge 2
curl --fail --silent --show-error --max-time 5 "$origin$mrl_support_route" -o "$temp_dir/mrl-support.html"
grep -Eq '<title>[^<]*Mini Rent Ledger[^<]*</title>' "$temp_dir/mrl-support.html"
grep -Fq 'href="mailto:support@endit.com.au"' "$temp_dir/mrl-support.html"
grep -Fq 'How to Get Support</h2>' "$temp_dir/mrl-support.html"
grep -Fq 'What to Include in Your Support Request</h2>' "$temp_dir/mrl-support.html"
grep -Fq 'Privacy Note — Backup Files and Sensitive Data</h2>' "$temp_dir/mrl-support.html"
grep -Fq 'Data Recovery</h2>' "$temp_dir/mrl-support.html"
grep -Fq 'How does recovery from a device backup work?</h3>' "$temp_dir/mrl-support.html"
grep -Fq 'More → Settings → Ledger backup</strong>' "$temp_dir/mrl-support.html"
grep -Fq 'Copy diagnostics</strong>' "$temp_dir/mrl-support.html"
grep -Fq 'Restore backup</strong>' "$temp_dir/mrl-support.html"
test "$(grep -Fo "href=\"$mrl_route/privacy\"" "$temp_dir/mrl-support.html" | wc -l)" -ge 2

for document in privacy terms; do
    legal_path="$mrl_route/$document"
    curl --fail --silent --show-error --max-time 5 "$origin/$document" -o "$temp_dir/legal-index.html"
    test "$(grep -Fo "href=\"$legal_path\"" "$temp_dir/legal-index.html" | wc -l)" -ge 2
    test "$(grep -Fo "href=\"$legal_path\"" "$temp_dir/mrl.html" | wc -l)" -ge 2
    curl --fail --silent --show-error --max-time 5 "$origin$legal_path" -o "$temp_dir/mrl-$document.html"
    grep -Fq "rel=\"canonical\" href=\"https://endit.com.au$legal_path\"" "$temp_dir/mrl-$document.html"
    grep -Eq '<title>[^<]*Mini Rent Ledger[^<]*</title>' "$temp_dir/mrl-$document.html"
    grep -Fq 'href="mailto:support@endit.com.au"' "$temp_dir/mrl-$document.html"
    if grep -Eiq 'draft for owner review|owner review before publication' "$temp_dir/mrl-$document.html"; then
        printf 'Owner review notes found on %s\n' "$legal_path" >&2
        exit 1
    fi
done

grep -Fq 'Android 12 and later.</strong>' "$temp_dir/mrl-privacy.html"
grep -Fq 'Android 7–11.</strong>' "$temp_dir/mrl-privacy.html"
grep -Fq 'iCloud Backup, computer backups and Quick Start' "$temp_dir/mrl-privacy.html"
grep -Fq 'Eligible device backups may include the ledger' "$temp_dir/mrl-terms.html"
test "$(grep -Fo "href=\"$mrl_route/privacy\"" "$temp_dir/mrl-terms.html" | wc -l)" -ge 2

for asset in mrl-icon-192.png mrl-wordmark-on-dark.svg mrl-social-share-1200x630.jpg; do
    curl --fail --silent --show-error --max-time 5 "$origin$mrl_assets/$asset" -o "$temp_dir/asset"
    test -s "$temp_dir/asset"
done

for asset in overdue-rent.png rent-ledger.png properties.png expenses.png bond-history.png; do
    curl --fail --silent --show-error --max-time 5 "$origin$mrl_screenshots/$asset" -o "$temp_dir/asset"
    test -s "$temp_dir/asset"
done

status=$(curl --silent --show-error --max-time 5 --output /dev/null --write-out '%{http_code}' \
    "$origin/missing-route-for-smoke-test")
test "$status" = 404

for extension in css js; do
    asset=$(grep -Eo -m 1 "/assets/[^\"<> ]+\.$extension" "$temp_dir/home.html" | sed -n '1p')
    curl --fail --silent --show-error --max-time 5 "$origin$asset" -o "$temp_dir/asset"
    test -s "$temp_dir/asset"
done

printf 'Worker served thirteen pages, a 404, built CSS and JavaScript, and Mini Rent Ledger branding and screenshots.\n'

if [ "${1:-}" = "--browser" ]; then
    node scripts/smoke-layout.mjs "$origin"
fi
