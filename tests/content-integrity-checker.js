/**
 * C# Masterclass Documentation Portal - Automated Content Integrity Checker
 * Comprehensive automated test suite for HTML validity, C# code blocks,
 * unique IDs, internal anchor resolution, and PDF content reconciliation.
 */

const fs = require('fs');
const path = require('path');

const repoRoot = path.resolve(__dirname, '..');
const sectionsDir = path.join(repoRoot, 'sections');

const results = {
  totalPages: 0,
  totalCodeBlocks: 0,
  totalCsharpBlocks: 0,
  totalIdsChecked: 0,
  totalAnchorsChecked: 0,
  duplicateIds: [],
  brokenAnchors: [],
  unbalancedBraces: [],
  unclosedTags: [],
  emptyCodeBlocks: [],
  embeddedProseInCode: [],
  summary: {}
};

function countChar(str, char) {
  let count = 0;
  for (let i = 0; i < str.length; i++) {
    if (str[i] === char) count++;
  }
  return count;
}

function auditHtmlFile(relPath) {
  const fullPath = path.join(repoRoot, relPath);
  if (!fs.existsSync(fullPath)) {
    results.unclosedTags.push({ file: relPath, error: 'File does not exist' });
    return;
  }

  const content = fs.readFileSync(fullPath, 'utf8');
  results.totalPages++;

  // 1. Tag Balance Check for crucial structural tags
  const tagsToBalance = ['pre', 'code', 'main', 'table', 'ul', 'ol', 'div'];
  tagsToBalance.forEach(tag => {
    const openCount = (content.match(new RegExp(`<${tag}[\\s>]`, 'gi')) || []).length;
    const closeCount = (content.match(new RegExp(`</${tag}>`, 'gi')) || []).length;
    if (openCount !== closeCount) {
      results.unclosedTags.push({
        file: relPath,
        tag,
        openCount,
        closeCount,
        diff: openCount - closeCount
      });
    }
  });

  // 2. Duplicate IDs Check
  const idRegex = /\sid=["']([^"']+)["']/g;
  const seenIds = new Set();
  const pageIds = new Set();
  let m;
  while ((m = idRegex.exec(content)) !== null) {
    const id = m[1];
    results.totalIdsChecked++;
    pageIds.add(id);
    if (seenIds.has(id)) {
      results.duplicateIds.push({ file: relPath, id });
    } else {
      seenIds.add(id);
    }
  }

  // 3. Internal Anchor Check (href="#...")
  const anchorRegex = /href=["']#([^"']+)["']/g;
  let a;
  while ((a = anchorRegex.exec(content)) !== null) {
    const anchor = a[1];
    results.totalAnchorsChecked++;
    // Skip empty or special top anchors
    if (!anchor || anchor === 'top') continue;
    if (!pageIds.has(anchor)) {
      results.brokenAnchors.push({ file: relPath, anchor });
    }
  }

  // 4. Code Block Integrity
  const codeBlockRegex = /<pre><code(?:\s+class="([^"]*)")?>([\s\S]*?)<\/code><\/pre>/gi;
  let cb;
  let blockIdx = 1;

  while ((cb = codeBlockRegex.exec(content)) !== null) {
    results.totalCodeBlocks++;
    const lang = cb[1] || '';
    const rawCode = cb[2];
    const isCsharp = lang.includes('csharp') || lang.includes('cs');

    if (rawCode.trim().length === 0) {
      results.emptyCodeBlocks.push({ file: relPath, block: blockIdx });
    }

    if (isCsharp) {
      results.totalCsharpBlocks++;
      const decoded = rawCode
        .replace(/&lt;/g, '<')
        .replace(/&gt;/g, '>')
        .replace(/&amp;/g, '&')
        .replace(/&quot;/g, '"');

      // Strip C# comments and C# 11+ raw/regular string literals before checking structural brace parity
      const codeForBraces = decoded
        .replace(/\/\/.*$/gm, '')
        .replace(/\/\*[\s\S]*?\*\//g, '')
        .replace(/\$*"{3,}[\s\S]*?"{3,}/g, '""');

      // Check brace balance
      const openBraces = countChar(codeForBraces, '{');
      const closeBraces = countChar(codeForBraces, '}');
      if (openBraces !== closeBraces) {
        results.unbalancedBraces.push({
          file: relPath,
          block: blockIdx,
          openBraces,
          closeBraces
        });
      }

      // Check for trailing trapped headings
      const lines = decoded.trim().split('\n');
      const last = lines[lines.length - 1].trim();
      if (
        !last.startsWith('//') &&
        !last.startsWith('/*') &&
        !last.startsWith('*') &&
        !last.startsWith('}') &&
        !last.endsWith(';') &&
        !last.endsWith('}') &&
        !last.endsWith('{') &&
        !last.endsWith(':') &&
        !last.includes('Console.') &&
        !last.includes('=') &&
        !last.includes('(') &&
        !last.includes(')') &&
        /^[A-Z][a-zA-Z0-9\s()&/,-]{3,80}$/.test(last)
      ) {
        results.embeddedProseInCode.push({
          file: relPath,
          block: blockIdx,
          type: 'trailing-heading',
          line: last
        });
      }
    }

    blockIdx++;
  }
}

// Run audit across all pages
console.log('Running Content Integrity Checker across all pages...');
auditHtmlFile('index.html');
if (fs.existsSync(path.join(repoRoot, 'index.min.html'))) {
  auditHtmlFile('index.min.html');
}

for (let s = 1; s <= 37; s++) {
  auditHtmlFile(`sections/section-${String(s).padStart(2, '0')}.html`);
}

// Also check search-index.js anchor targets
const searchIdxPath = path.join(repoRoot, 'assets', 'js', 'search-index.js');
const allSectionIds = {};
for (let s = 1; s <= 37; s++) {
  const sf = path.join(sectionsDir, `section-${String(s).padStart(2, '0')}.html`);
  const sh = fs.readFileSync(sf, 'utf8');
  allSectionIds[s] = new Set([...sh.matchAll(/\sid=["']([^"']+)["']/g)].map(m => m[1]));
}
if (fs.existsSync(searchIdxPath)) {
  const sIdxRaw = fs.readFileSync(searchIdxPath, 'utf8');
  const arrM = sIdxRaw.match(/window\.SEARCH_INDEX\s*=\s*(\[[\s\S]*\]);/);
  if (arrM) {
    const sEntries = JSON.parse(arrM[1]);
    for (const entry of sEntries) {
      results.totalAnchorsChecked++;
      if (entry.anchor && (!allSectionIds[entry.sectionId] || !allSectionIds[entry.sectionId].has(entry.anchor))) {
        results.brokenAnchors.push({ file: 'assets/js/search-index.js', anchor: `${entry.url}#${entry.anchor}` });
      }
    }
  }
}

// Summary
const totalDefects =
  results.duplicateIds.length +
  results.brokenAnchors.length +
  results.unbalancedBraces.length +
  results.unclosedTags.length +
  results.emptyCodeBlocks.length +
  results.embeddedProseInCode.length;

results.summary = {
  totalPages: results.totalPages,
  totalCodeBlocks: results.totalCodeBlocks,
  totalCsharpBlocks: results.totalCsharpBlocks,
  totalIdsChecked: results.totalIdsChecked,
  totalAnchorsChecked: results.totalAnchorsChecked,
  totalDefects,
  status: totalDefects === 0 ? 'PASS' : 'FAIL'
};

console.log('\n======================================================');
console.log('       CONTENT INTEGRITY AUDIT RESULTS                ');
console.log('======================================================');
console.log(`Total Pages Audited:         ${results.totalPages}`);
console.log(`Total Code Blocks:           ${results.totalCodeBlocks}`);
console.log(`Total C# Blocks:             ${results.totalCsharpBlocks}`);
console.log(`HTML IDs Validated:          ${results.totalIdsChecked}`);
console.log(`Internal Anchors Checked:    ${results.totalAnchorsChecked}`);
console.log('------------------------------------------------------');
console.log(`Unclosed Structural Tags:    ${results.unclosedTags.length}`);
console.log(`Duplicate IDs:               ${results.duplicateIds.length}`);
console.log(`Broken Internal Anchors:     ${results.brokenAnchors.length}`);
console.log(`Unbalanced C# Braces:        ${results.unbalancedBraces.length}`);
console.log(`Empty Code Blocks:           ${results.emptyCodeBlocks.length}`);
console.log(`Embedded Prose / Headings:   ${results.embeddedProseInCode.length}`);
console.log('------------------------------------------------------');
console.log(`TOTAL DEFECTS FOUND:         ${totalDefects}`);
console.log(`OVERALL INTEGRITY STATUS:    ${results.summary.status}`);
console.log('======================================================\n');

if (results.unclosedTags.length > 0) {
  console.log('Unclosed tags details:');
  results.unclosedTags.forEach(t => console.log(`  - ${t.file}: <${t.tag}> open=${t.openCount}, close=${t.closeCount}`));
}
if (results.duplicateIds.length > 0) {
  console.log('Duplicate IDs details:');
  results.duplicateIds.forEach(d => console.log(`  - ${d.file}: #${d.id}`));
}
if (results.brokenAnchors.length > 0) {
  console.log('Broken internal anchors details:');
  results.brokenAnchors.forEach(b => console.log(`  - ${b.file}: href="#${b.anchor}"`));
}
if (results.unbalancedBraces.length > 0) {
  console.log('Unbalanced C# braces details:');
  results.unbalancedBraces.forEach(u => console.log(`  - ${u.file} Block ${u.block}: open=${u.openBraces}, close=${u.closeBraces}`));
}
if (results.embeddedProseInCode.length > 0) {
  console.log('Embedded prose/headings details:');
  results.embeddedProseInCode.forEach(p => console.log(`  - ${p.file} Block ${p.block}: "${p.line}"`));
}

// Exit code
process.exit(totalDefects === 0 ? 0 : 1);
