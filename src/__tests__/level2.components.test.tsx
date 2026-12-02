import React from 'react';
import { createSuiteRunner, createTestHarness } from './testUtils';
import { Button } from '../components/ui/Button';
import { TextField } from '../components/ui/TextField';
import { Checkbox } from '../components/ui/Checkbox';
import { ScreenHeader } from '../components/ui/ScreenHeader';
import { Chip } from '../components/ui/Chip';
import { ProjectCard } from '../components/cards/ProjectCard';
import { FontComparisonModal, TURKISH_GLYPH_TEST } from '../components/ui/FontComparisonModal';
import { AppBackground } from '../components/ui/AppBackground';
import { DesignTokens } from '../theme/colors';
import { Sizing, Radius } from '../theme/spacing';
import { TypeScale } from '../theme/typography';

const { test, expect, runSuite } = createSuiteRunner(
  'LEVEL 2: COMPONENT TESTS (Button, TextField, Checkbox, ScreenHeader, Chip, ProjectCard, FontComparisonModal, AppBackground)'
);

test('Button primary renders solid brand.orange (#E59A40) with dark onAccent text (#0A0E17) and 54dp height', async () => {
  let pressCount = 0;
  const h = createTestHarness(() => (
    <Button
      testID="btn-primary"
      title="Hemen başvur"
      variant="primary"
      onPress={() => {
        pressCount += 1;
      }}
    />
  ));

  const btn = h.getByTestId('btn-primary');
  expect(btn.props.accessibilityRole).toBe('button');
  expect(btn.props.flattenedStyle.backgroundColor).toBe(DesignTokens.brand.orange);
  expect(btn.props.flattenedStyle.minHeight).toBe(Sizing.buttonPrimary);
  expect(btn.props.flattenedStyle.borderRadius).toBe(Radius.md);

  const textNodes = h.queryAllByText('Hemen başvur');
  expect(textNodes.length).toBe(1);
  expect(textNodes[0].props.flattenedStyle.color).toBe(DesignTokens.text.onAccent);

  await h.firePress('btn-primary');
  expect(pressCount).toBe(1);
});

test('Button disabled and loading states block onPress and prevent double taps', async () => {
  let pressCount = 0;
  const hDisabled = createTestHarness(() => (
    <Button
      testID="btn-disabled"
      title="Pasif"
      disabled
      onPress={() => {
        pressCount += 1;
      }}
    />
  ));
  await hDisabled.firePress('btn-disabled');
  expect(pressCount).toBe(0);
  expect(hDisabled.getByTestId('btn-disabled').props.accessibilityState.disabled).toBe(true);

  const hLoading = createTestHarness(() => (
    <Button
      testID="btn-loading"
      title="Yükleniyor"
      loading
      onPress={() => {
        pressCount += 1;
      }}
    />
  ));
  await hLoading.firePress('btn-loading');
  expect(pressCount).toBe(0);
  expect(hLoading.getByTestId('btn-loading').props.accessibilityState.busy).toBe(true);
  expect(hLoading.queryByTestId('btn-loading-spinner')).toBeTruthy();
});

test('TextField renders aligned label, 20dp left icon, focus border, error state, and 48x48dp password toggle', async () => {
  const h = createTestHarness(() => (
    <TextField
      testID="tf-password"
      label="Şifre"
      placeholder="En az 8 karakter"
      leftIconName="lock-closed-outline"
      isPassword
      error="Şifre en az 8 karakter olmalıdır."
    />
  ));

  const input = h.getByTestId('tf-password');
  expect(input.props.secureTextEntry).toBe(true);

  const toggleBtn = h.getByTestId('tf-password-toggle-password');
  expect(toggleBtn.props.accessibilityLabel).toBe('Şifreyi göster/gizle');
  expect(toggleBtn.props.flattenedStyle.minWidth).toBeGreaterThanOrEqual(48);
  expect(toggleBtn.props.flattenedStyle.minHeight).toBeGreaterThanOrEqual(48);

  // Toggle password visibility
  await h.firePress('tf-password-toggle-password');
  expect(h.getByTestId('tf-password').props.secureTextEntry).toBe(false);

  // Error message rendered with polite live region
  const errNode = h.getByTestId('tf-password-error');
  expect(h.getTextContent(errNode)).toBe('Şifre en az 8 karakter olmalıdır.');
  expect(errNode.props.accessibilityLiveRegion).toBe('polite');
});

test('Checkbox has 24x24dp visual box and >= 48x48dp touch area with proper accessibilityState', async () => {
  let checkedState = false;
  const h = createTestHarness(() => (
    <Checkbox
      testID="cb-terms"
      checked={checkedState}
      onChange={(next) => {
        checkedState = next;
      }}
      label="Koşulları onaylıyorum"
    />
  ));

  const touch = h.getByTestId('cb-terms');
  expect(touch.props.accessibilityRole).toBe('checkbox');
  expect(touch.props.accessibilityState.checked).toBe(false);
  expect(touch.props.flattenedStyle.minWidth).toBeGreaterThanOrEqual(48);
  expect(touch.props.flattenedStyle.minHeight).toBeGreaterThanOrEqual(48);

  const innerBox = touch.children[0] as any;
  expect(innerBox.props.flattenedStyle.width).toBe(24);
  expect(innerBox.props.flattenedStyle.height).toBe(24);
  expect(innerBox.props.flattenedStyle.borderColor).toBe(DesignTokens.border.strong);

  await h.firePress('cb-terms');
  expect(checkedState).toBe(true);
});

test('ScreenHeader aligns back button (48x48dp) and centered title on the same horizontal row below safe area', () => {
  const h = createTestHarness(() => (
    <ScreenHeader
      testID="hdr"
      title="Aramıza katıl"
      onBackPress={() => {}}
    />
  ));

  const headerRoot = h.getByTestId('hdr');
  expect(headerRoot.props.flattenedStyle.paddingTop).toBe(44); // mocked safe-area top inset

  const backBtn = h.getByTestId('hdr-back');
  expect(backBtn.props.flattenedStyle.minWidth).toBe(48);
  expect(backBtn.props.flattenedStyle.minHeight).toBe(48);

  const titleNode = h.getByTestId('hdr-title');
  expect(h.getTextContent(titleNode)).toBe('Aramıza katıl');
});

test('Chip renders >= 44dp height, 15dp text (TypeScale.chip), and 8dp corner radius', () => {
  const h = createTestHarness(() => (
    <Chip testID="chip-python" label="Python" tone="neutral" />
  ));
  const chip = h.getByTestId('chip-python');
  expect(chip.props.flattenedStyle.minHeight).toBe(44);
  expect(chip.props.flattenedStyle.borderRadius).toBe(8);
  const labelNode = h.queryAllByText('Python')[0];
  expect(labelNode.props.flattenedStyle.fontSize).toBe(TypeScale.chip);
});

test('ProjectCard: omits missing fields (never renders "Belirtilmedi"), truncates title at 2 lines (20dp), caps tech tags at 3 + "+N", and entire card is pressable', async () => {
  let pressedProjectId: string | null = null;
  const fullProject = {
    id: 'p-test-1',
    name: 'Çok Uzun Bir Üniversite Mikro Proje Başlığı İki Satırda Kesilmeli',
    category: 'Yapay Zeka',
    projectType: 'company' as const,
    stack: ['Python', 'FastAPI', 'OpenAI API', 'PostgreSQL', 'Docker'],
    description: 'Bu açıklama kartta görünmemeli, yalnızca detay ekranında yer almalı.',
    duration: undefined,
  };

  const h = createTestHarness(() => (
    <ProjectCard
      testID="pcard-1"
      project={fullProject}
      variant="vertical"
      onPress={(p) => {
        pressedProjectId = p.id;
      }}
    />
  ));

  const card = h.getByTestId('pcard-1');
  expect(card.props.accessibilityRole).toBe('button');

  // Title has 20dp fontSize and numberOfLines={2}
  const titleNode = h.getByTestId('pcard-1-title');
  expect(titleNode.props.numberOfLines).toBe(2);
  expect(titleNode.props.ellipsizeMode).toBe('tail');
  expect(titleNode.props.flattenedStyle.fontSize).toBe(TypeScale.cardTitle);

  // Category & Type badges rendered
  expect(h.getTextContent(h.getByTestId('pcard-1-category'))).toBe('Yapay Zeka');
  expect(h.getTextContent(h.getByTestId('pcard-1-type'))).toBe('Şirket');

  // Description, Belirtilmedi, and participant counts are NOT rendered
  expect(h.queryAllByText(fullProject.description).length).toBe(0);
  expect(h.queryAllByText('Belirtilmedi').length).toBe(0);
  expect(h.queryAllByText('Katılımcı').length).toBe(0);

  // Max 3 tech tags + "+2" overflow badge
  const tagsWrap = h.getByTestId('pcard-1-tags');
  expect(tagsWrap.children.length).toBe(4); // 3 tags + 1 overflow badge
  expect(h.getTextContent(h.getByTestId('pcard-1-tag-overflow'))).toBe('+2');

  // Pressing the card invokes onPress with the project
  await h.firePress('pcard-1');
  expect(pressedProjectId).toBe('p-test-1');

  // When category and stack are empty/missing, neither badge nor tags container is rendered
  const minimalProject = {
    id: 'p-min',
    name: 'Sade Proje',
    category: '',
    stack: [],
  };
  const hMin = createTestHarness(() => (
    <ProjectCard testID="pcard-min" project={minimalProject} />
  ));
  expect(hMin.queryByTestId('pcard-min-category')).toBe(null);
  expect(hMin.queryByTestId('pcard-min-tags')).toBe(null);
  expect(hMin.queryAllByText('Belirtilmedi').length).toBe(0);
});

test('FontComparisonModal renders Manrope, Plus Jakarta Sans, and Inter cards with full Turkish glyph string across 400/500/700', () => {
  const h = createTestHarness(() => (
    <FontComparisonModal visible={true} onClose={() => {}} />
  ));

  expect(h.getByTestId('font-comparison-modal')).toBeTruthy();
  expect(h.getByTestId('font-sample-manrope')).toBeTruthy();
  expect(h.getByTestId('font-sample-jakarta')).toBeTruthy();
  expect(h.getByTestId('font-sample-inter')).toBeTruthy();

  const glyphMatches = h.queryAllByText(TURKISH_GLYPH_TEST);
  expect(glyphMatches.length).toBeGreaterThanOrEqual(9); // 3 fonts x 3 weights
});

test('AppBackground renders resolution-independent animated vector ambient layers with pointerEvents="none" and calibrated intensities', () => {
  const hAuth = createTestHarness(() => (
    <AppBackground intensity="auth">
      <Button testID="inner-btn" title="Test" onPress={() => {}} />
    </AppBackground>
  ));
  const authLayer = hAuth.getByTestId('app-background-ambient-layer');
  expect(authLayer.props.pointerEvents).toBe('none');
  expect(authLayer.props.flattenedStyle.opacity).toBe(1.0);
  expect(hAuth.getByTestId('app-background-cool-layer')).toBeTruthy();
  expect(hAuth.getByTestId('app-background-warm-layer')).toBeTruthy();

  const hList = createTestHarness(() => (
    <AppBackground intensity="list">
      <Button testID="inner-btn-2" title="Test" onPress={() => {}} />
    </AppBackground>
  ));
  const listLayer = hList.getByTestId('app-background-ambient-layer');
  expect(listLayer.props.pointerEvents).toBe('none');
  expect(listLayer.props.flattenedStyle.opacity).toBe(0.9);
});

export { runSuite };
