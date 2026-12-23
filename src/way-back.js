import { blocksOf } from './markdown.js';

// "Going back to Linux Mint", word for word as caramos-convert leaves it on a converted computer. src/guides/way-back.txt
// is what this prints, in a clone of the CaramOS tag the published file was built from (never data/cach-quay-lai.txt,
// a template with marks in it):
//
//   PYTHONPATH=packages/caramos-convert/src python3 -B -c 'from caramos_convert import way_back; print(way_back.text([]), end="")'
//
// Both languages are in it, Vietnamese first, each under a title in capitals. In each: a heading follows two empty
// lines, a command is indented by four spaces, "- " starts a step.
const second = 'GOING BACK TO LINUX MINT';

// One language of the text as Markdown, its title left out. `ownFile` is the sentence the site adds to way 3.
export function wayBackMarkdown(raw, lang, ownFile) {
  const cut = raw.indexOf(second);
  if (cut < 0) throw new Error('way-back.txt has no English part');
  const lines = (lang === 'vi' ? raw.slice(0, cut) : raw.slice(cut)).trim().split('\n').slice(1);
  const out = [];
  let step = false; // under a step a command belongs to it
  for (let i = 0; i < lines.length; i += 1) {
    const line = lines[i];
    if (line.startsWith('    ')) {
      const indent = step ? '   ' : '';
      out.push(`${indent}\`\`\``);
      while (i < lines.length && lines[i].startsWith('    ')) {
        out.push(`${indent}${lines[i].slice(4)}`);
        i += 1;
      }
      i -= 1;
      out.push(`${indent}\`\`\``);
    } else if (line && i > 1 && !lines[i - 1] && !lines[i - 2]) {
      step = false;
      out.push(`### ${line}`);
      if (line.startsWith('3. ')) out.push('', `> ${ownFile}`);
    } else {
      if (line) step = line.startsWith('- ');
      out.push(line);
    }
  }
  return out.join('\n');
}

// Its commands are for a text screen, some of them one or the other: no Copy button.
export function wayBackBlocks(raw, lang, ownFile) {
  const plain = (blocks) => blocks.map((block) => (block.type === 'code' ? { ...block, copy: false }
    : block.items ? { ...block, items: block.items.map((item) => ({ ...item, blocks: plain(item.blocks) })) } : block));
  return plain(blocksOf(wayBackMarkdown(raw, lang, ownFile), 'way-back.txt'));
}
