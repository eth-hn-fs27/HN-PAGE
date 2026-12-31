#!/bin/bash
# Copies course material from the private repositories to the places where participants open it: pages, decks and
# files into public/ of this site, notebooks into the public exercise repositories. The clones of all repositories
# lie beside this one. What is committed in a clone is copied, byte for byte; uncommitted work stays out.
#
#   bash scripts/copy-materials.sh                copies, and names what has to be committed
#   bash scripts/copy-materials.sh live           compares what is online with the committed originals
#   bash scripts/copy-materials.sh copy <name>    only the lines of the table that contain <name>, so that work that
#   bash scripts/copy-materials.sh live <name>    others have not finished stays where it is
#
# A line of the table: repository, file or folder in it, target repository, file or folder in that.
set -euo pipefail
ORG=eth-hn-fs27
SITE=HN-PAGE
TABLE='
d1-lecture-material  1-introduction-to-python/square-root/index.html  HN-PAGE  public/viz/d1/square-root/index.html
d1-lecture-material  2-python-constructs/two-puzzles/index.html       HN-PAGE  public/viz/d1/two-puzzles/index.html
d1-lecture-material  3-classes/achilles-and-tortoise/index.html       HN-PAGE  public/viz/d1/achilles-and-tortoise/index.html
d1-lecture-material  4-linear-algebra/products/index.html             HN-PAGE  public/viz/d1/products/index.html
d1-lecture-material  5-statistics/way-to-work/index.html              HN-PAGE  public/viz/d1/way-to-work/index.html
d2-lecture-material  1-neural-networks/carriers-fee/index.html  HN-PAGE  public/viz/d2/carriers-fee/index.html
d2-lecture-material  2-empirical-risk-and-gradient-descent/boxes-for-tomorrow/index.html  HN-PAGE  public/viz/d2/boxes-for-tomorrow/index.html
d2-lecture-material  3-gradient-descent-part-2/map-of-guesses/index.html  HN-PAGE  public/viz/d2/map-of-guesses/index.html
d2-lecture-material  4-pytorch/one-minute-ahead/index.html  HN-PAGE  public/viz/d2/one-minute-ahead/index.html
d2-lecture-material  5-coding-agents/agent-at-work/index.html  HN-PAGE  public/viz/d2/agent-at-work/index.html
d4-lecture-material  1-attention/wuggish/index.html  HN-PAGE  public/viz/d4/wuggish/index.html
d4-lecture-material  2-transformers/next-word/index.html  HN-PAGE  public/viz/d4/next-word/index.html
d5-lecture-material  2-reasoning-models/shell-game/page/index.html  HN-PAGE  public/viz/d5/shell-game/index.html
d5-lecture-material  3-agentic-ai/spy-game/page/index.html  HN-PAGE  public/viz/d5/stolen-recipe/index.html
d5-lecture-material  3-agentic-ai/agents/page/index.html  HN-PAGE  public/viz/d5/inside-the-robot/index.html
d5-lecture-material  4-distributed-training/parallel-linear-algebra/sketch/index.html  HN-PAGE  public/viz/d5/reply-all/index.html
d5-lecture-material  4-distributed-training/large-scale-computers/sketch/index.html  HN-PAGE  public/viz/d5/laundry-room/index.html
d5-lecture-material  4-distributed-training/parallel-regression/sketch/index.html  HN-PAGE  public/viz/d5/one-board-two-children/index.html
d5-lecture-material  4-distributed-training/parallel-training/sketch/index.html  HN-PAGE  public/viz/d5/please-find-attached/index.html
d5-lecture-material  2-reasoning-models/shell-game/notebook/shell_game.ipynb  d5-cx-public  shell-game/shell_game.ipynb
d5-lecture-material  2-reasoning-models/shell-game/notebook/shell_game_solutions.ipynb  d5-cx-public  shell-game/shell_game_solutions.ipynb
d5-lecture-material  3-agentic-ai/agents/notebook/stolen_recipe.ipynb  d5-cx-public  stolen-recipe/stolen_recipe.ipynb
d5-lecture-material  3-agentic-ai/agents/notebook/stolen_recipe_solutions.ipynb  d5-cx-public  stolen-recipe/stolen_recipe_solutions.ipynb
d5-lecture-material  3-agentic-ai/agents/notebook/hotel.py  d5-cx-public  stolen-recipe/hotel.py
d5-lecture-material  3-agentic-ai/agents/notebook/hotel_drawing.json  d5-cx-public  stolen-recipe/hotel_drawing.json
'

cd "$(dirname "$0")/../.."
mode=${1:-copy}
only=${2:-}
wrong=0
lines=0

case $mode in copy | live) ;; *) echo "copy or live, then a name if wanted: $mode is neither" >&2; exit 1 ;; esac

# The address of a file that participants open: this site, or GitHub's plain files (up to five minutes old).
address() {
  if [ "$1" = "$SITE" ]; then echo "https://$ORG.github.io/$SITE/${2#public/}"; else echo "https://raw.githubusercontent.com/$ORG/$1/main/$2"; fi
}

while read -r from path to target; do
  [ -n "$from" ] || continue
  [[ "$from $path $to $target" == *"$only"* ]] || continue
  lines=$((lines + 1))
  for clone in "$from" "$to"; do
    [ -e "$clone/.git" ] || { echo "no clone of $clone in $PWD" >&2; exit 1; }
  done
  files=$(git -C "$from" ls-tree -r --name-only HEAD -- "$path")
  [ -n "$files" ] || { echo "$from holds no committed $path" >&2; exit 1; }
  [ -z "$(git -C "$from" status --porcelain -- "$path")" ] || echo "$from/$path: uncommitted changes stay out" >&2
  while IFS= read -r file; do
    copy="$target${file#"$path"}"
    if [ "$mode" = live ]; then
      url=$(address "$to" "$copy")
      if curl -fsSL "$url" 2>/dev/null | cmp -s - <(git -C "$from" show "HEAD:$file"); then echo "equal      $url"; else echo "DIFFERENT  $url"; wrong=1; fi
    else
      mkdir -p "$(dirname "$to/$copy")"
      git -C "$from" show "HEAD:$file" > "$to/$copy"
      echo "$from $(git -C "$from" rev-parse --short HEAD)  $to/$copy"
    fi
  done <<< "$files"
  if [ "$mode" = copy ] && [ -d "$to/$target" ]; then
    (cd "$to/$target" && find . -type f ! -name .DS_Store | sed 's|^\./||') | while IFS= read -r file; do
      git -C "$from" cat-file -e "HEAD:$path/$file" 2>/dev/null || echo "no longer in $from: $to/$target/$file" >&2
    done
  fi
done <<< "$TABLE"
[ "$lines" -gt 0 ] || { echo "no line of the table contains $only" >&2; exit 1; }

if [ "$mode" = copy ]; then
  echo "to commit:"
  for clone in $(awk 'NF { print $3 }' <<< "$TABLE" | sort -u); do git -C "$clone" status --short | sed "s|^|  $clone |"; done
fi
exit $wrong
