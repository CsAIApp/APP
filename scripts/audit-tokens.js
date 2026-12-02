/**
 * Level 0 Static Token & Style Audit Script
 *
 * Scans all non-theme src/ files and strict design-system/screen files to ensure:
 * 1. 0 hardcoded `fontSize` declarations outside src/theme/ across the entire src/ tree.
 * 2. 0 occurrences of "Belirtilmedi" across src/.
 * 3. 0 Unicode emoji characters across src/ (excluding __tests__).
 * 4. 0 hardcoded hex colors (#xxx / #xxxxxx) or LinearGradient in strict design-system & screen files.
 * 5. 0 `allowFontScaling={false}` in strict design-system & screen files.
 */

const fs = require('fs');
const path = require('path');

const ROOT = path.resolve(__dirname, '..');
const SRC_DIR = path.join(ROOT, 'src');

// Primary audited files for solid design tokens & zero hex literals
const STRICT_FILES = [
  'src/components/ui/Button.tsx',
  'src/components/ui/TextField.tsx',
  'src/components/ui/Checkbox.tsx',
  'src/components/ui/ScreenHeader.tsx',
  'src/components/ui/SectionHeader.tsx',
  'src/components/ui/Chip.tsx',
  'src/components/ui/Card.tsx',
  'src/components/ui/Divider.tsx',
  'src/components/ui/ActionBar.tsx',
  'src/components/ui/LegalModal.tsx',
  'src/components/ui/FontComparisonModal.tsx',
  'src/components/ui/SkeletonCard.tsx',
  'src/components/ui/GradientButton.tsx',
  'src/components/ui/GlassButton.tsx',
  'src/components/ui/GlassCard.tsx',
  'src/components/ui/Badge.tsx',
  'src/components/ui/Header.tsx',
  'src/components/ui/CustomDrawer.tsx',
  'src/components/cards/ProjectCard.tsx',
  'src/components/forms/Input.tsx',
  'src/navigation/CustomTabBar.tsx',
  'src/screens/explore/ExploreScreen.tsx',
  'src/screens/project/ProjectDetailScreen.tsx',
  'src/screens/auth/RegisterScreen.tsx',
  'src/screens/auth/LoginScreen.tsx',
  'src/screens/auth/LoginOptionsScreen.tsx',
  'src/screens/auth/WelcomeScreen.tsx',
];

const HEX_REGEX = /#[0-9A-Fa-f]{3,8}\b/g;
const FONT_SIZE_REGEX = /\bfontSize\s*:/g;
const BELIRTILMEDI_REGEX = /Belirtilmedi/i;
// Pictographic emoji characters (excluding standard ASCII/punctuation)
const EMOJI_REGEX = /[\u{1F300}-\u{1FAFF}\u{2728}\u{26A1}\u{1F389}]/gu;

let strictViolations = [];

for (const relPath of STRICT_FILES) {
  const fullPath = path.join(ROOT, relPath);
  if (!fs.existsSync(fullPath)) {
    strictViolations.push({ file: relPath, issue: 'Missing file' });
    continue;
  }
  const content = fs.readFileSync(fullPath, 'utf8');
  const lines = content.split('\n');

  lines.forEach((line, idx) => {
    const trimmed = line.trim();
    if (trimmed.startsWith('//') || trimmed.startsWith('*') || trimmed.startsWith('/*')) {
      return;
    }
    const hexMatches = line.match(HEX_REGEX);
    if (hexMatches) {
      strictViolations.push({
        file: relPath,
        line: idx + 1,
        issue: `Hardcoded hex color: ${hexMatches.join(', ')}`,
      });
    }
    if (line.includes('LinearGradient')) {
      strictViolations.push({
        file: relPath,
        line: idx + 1,
        issue: 'Forbidden LinearGradient usage on solid surface/button/header',
      });
    }
    if (line.includes('allowFontScaling={false}')) {
      strictViolations.push({
        file: relPath,
        line: idx + 1,
        issue: 'Forbidden allowFontScaling={false}',
      });
    }
  });
}

function walkFiles(dir, fileList = []) {
  const entries = fs.readdirSync(dir, { withFileTypes: true });
  for (const entry of entries) {
    const full = path.join(dir, entry.name);
    if (entry.isDirectory()) {
      if (entry.name === 'theme' || entry.name === '__tests__') continue;
      walkFiles(full, fileList);
    } else if (entry.name.endsWith('.ts') || entry.name.endsWith('.tsx')) {
      fileList.push(full);
    }
  }
  return fileList;
}

const allNonThemeFiles = walkFiles(SRC_DIR);
let fontSizeViolations = [];
let belirtilmediViolations = [];
let emojiViolations = [];

for (const file of allNonThemeFiles) {
  const relPath = path.relative(ROOT, file);
  const content = fs.readFileSync(file, 'utf8');
  const lines = content.split('\n');

  lines.forEach((line, idx) => {
    const trimmed = line.trim();
    if (trimmed.startsWith('//') || trimmed.startsWith('*') || trimmed.startsWith('/*')) {
      return;
    }
    if (FONT_SIZE_REGEX.test(line)) {
      fontSizeViolations.push({ file: relPath, line: idx + 1, text: trimmed });
    }
    FONT_SIZE_REGEX.lastIndex = 0;

    if (BELIRTILMEDI_REGEX.test(line)) {
      belirtilmediViolations.push({ file: relPath, line: idx + 1, text: trimmed });
    }

    const emojiMatches = line.match(EMOJI_REGEX);
    if (emojiMatches) {
      emojiViolations.push({
        file: relPath,
        line: idx + 1,
        emojis: emojiMatches.join(' '),
      });
    }
  });
}

console.log('=== LEVEL 0: TOKEN & STATIC STYLE AUDIT ===');
console.log(`Audited strict design-system & target screen files: ${STRICT_FILES.length}`);
console.log(`Total non-theme src/ files scanned: ${allNonThemeFiles.length}`);
console.log(`Strict token/gradient violations: ${strictViolations.length}`);
console.log(`Hardcoded fontSize violations (outside src/theme/): ${fontSizeViolations.length}`);
console.log(`"Belirtilmedi" placeholder violations: ${belirtilmediViolations.length}`);
console.log(`Emoji character violations: ${emojiViolations.length}`);

const totalViolations =
  strictViolations.length +
  fontSizeViolations.length +
  belirtilmediViolations.length +
  emojiViolations.length;

if (totalViolations > 0) {
  if (strictViolations.length > 0) {
    console.error('\nStrict violations:');
    strictViolations.forEach((v) =>
      console.error(`  - ${v.file}:${v.line || 0} -> ${v.issue}`)
    );
  }
  if (fontSizeViolations.length > 0) {
    console.error('\nHardcoded fontSize violations:');
    fontSizeViolations.forEach((v) =>
      console.error(`  - ${v.file}:${v.line} -> ${v.text}`)
    );
  }
  if (belirtilmediViolations.length > 0) {
    console.error('\n"Belirtilmedi" violations:');
    belirtilmediViolations.forEach((v) =>
      console.error(`  - ${v.file}:${v.line} -> ${v.text}`)
    );
  }
  if (emojiViolations.length > 0) {
    console.error('\nEmoji violations:');
    emojiViolations.forEach((v) =>
      console.error(`  - ${v.file}:${v.line} -> ${v.emojis}`)
    );
  }
  process.exit(1);
} else {
  console.log(
    'PASS: 0 hardcoded fontSize, 0 "Belirtilmedi", 0 emojis, and 0 strict token violations.'
  );
}
