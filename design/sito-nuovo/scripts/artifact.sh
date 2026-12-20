set -e
cd "$(dirname "$0")/.."
npx next build
rm -rf site
cp -R out site
cd site
mv _next app
find . -type f \( -name '*.html' -o -name '*.js' \) -print0 | xargs -0 sed -i '' 's#"/_next/#"./app/#g; s#\\"/_next/#\\"./app/#g'
rm -rf _not-found* 404.html __next* index.txt
sed -i '' 's#<head>#<head><script>history.replaceState=()=>{};history.pushState=()=>{}</script>#' index.html
find . -name '*.js' -print0 | xargs -0 sed -i '' 's#/ROOT/[^"]*/node_modules#/app/node_modules#g'
find app -mindepth 1 -maxdepth 1 -type d ! -name static -exec rm -r {} +
find app/static -mindepth 1 -maxdepth 1 -type d ! -name chunks ! -name media -exec rm -r {} +
