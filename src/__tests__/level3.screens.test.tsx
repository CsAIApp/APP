import React from 'react';
import { createSuiteRunner, createTestHarness } from './testUtils';
import { RegisterScreen } from '../screens/auth/RegisterScreen';
import { LoginScreen } from '../screens/auth/LoginScreen';
import { WelcomeScreen } from '../screens/auth/WelcomeScreen';
import { ExploreScreen } from '../screens/explore/ExploreScreen';
import { ProjectDetailScreen } from '../screens/project/ProjectDetailScreen';
import { DesignTokens } from '../theme/colors';
import { Sizing } from '../theme/spacing';
import { TypeScale } from '../theme/typography';

const { test, expect, runSuite } = createSuiteRunner(
  'LEVEL 3: SCREEN & INTEGRATION TESTS (Explore Pano, Login Instant Transition, Register Terms Gate, ProjectDetail)'
);

test('ExploreScreen (Pano): renders immediately without artificial loading delay, removes emojis & subtitles, deduplicates Recommended vs Popular, and has 0 "Belirtilmedi"', async () => {
  let navigatedProjectId: string | null = null;
  const mockNav = {
    navigate: (screen: string, params?: any) => {
      if (screen === 'ProjectDetail') {
        navigatedProjectId = params?.projectId;
      }
    },
  };

  const h = createTestHarness(() => <ExploreScreen navigation={mockNav} />);

  // 1. No skeleton loader on initial render when data is available
  expect(h.queryByTestId('explore-skeleton-list')).toBe(null);

  // 2. Search input has clean placeholder without ✨ emoji
  const searchInput = h.getByTestId('explore-search-input');
  expect(searchInput.props.placeholder).toBe('Proje veya takım arkadaşı ara');
  expect(searchInput.props.placeholder.includes('✨')).toBe(false);

  // 3. Filter chips have >= 44dp height and 15dp text
  const allPill = h.getByTestId('category-pill-Tümü');
  expect(allPill.props.flattenedStyle.minHeight).toBeGreaterThanOrEqual(Sizing.filterChipHeight);

  // 4. "Yeteneklerine en uygun projeler" subtitle is removed
  expect(h.queryAllByText('Yeteneklerine en uygun projeler').length).toBe(0);
  expect(h.queryAllByText('Senin için Seçtiklerimiz').length).toBe(1);

  // 5. Deduplication: "Kampüs Etkinlik Uygulaması" (p2) is in Recommended, so it is NOT repeated in Popular
  expect(h.queryByTestId('recommended-card-p1')).toBeTruthy();
  expect(h.queryByTestId('recommended-card-p2')).toBeTruthy();
  expect(h.queryByTestId('popular-card-p2')).toBe(null);
  expect(h.queryByTestId('popular-card-p3')).toBeTruthy();

  // 6. Zero "Belirtilmedi" / "Süre Belirtilmedi" anywhere in Pano
  expect(h.queryAllByText('Belirtilmedi').length).toBe(0);
  expect(h.queryAllByText('Süre Belirtilmedi').length).toBe(0);

  // 7. Tapping a project card navigates to ProjectDetail
  await h.firePress('recommended-card-p1');
  expect(navigatedProjectId).toBe('p1');
});

test('LoginScreen -> Pano Transition: valid credentials trigger onLogin synchronously with 0 artificial setTimeout/splash delay', async () => {
  let loggedInEmail: string | null = null;
  const h = createTestHarness(() => (
    <LoginScreen
      onLogin={(email: string) => {
        loggedInEmail = email;
      }}
    />
  ));

  h.fireChangeText('login-email-input', 'Selin.Kaya@itu.edu.tr');
  h.fireChangeText('login-password-input', 'GucluSifre123!');

  await h.firePress('login-submit-button');
  expect(loggedInEmail).toBe('selin.kaya@itu.edu.tr');
});

test('RegisterScreen Terms Gate: blocks email AND all 4 social buttons (0 callback/API calls) when checkbox is unchecked', async () => {
  let registerCalls = 0;
  let githubCalls = 0;
  let googleCalls = 0;
  let linkedinCalls = 0;
  let appleCalls = 0;
  let socialRegisterCalls = 0;

  const h = createTestHarness(() => (
    <RegisterScreen
      onRegister={() => {
        registerCalls += 1;
      }}
      onGitHub={() => {
        githubCalls += 1;
      }}
      onGoogle={() => {
        googleCalls += 1;
      }}
      onLinkedIn={() => {
        linkedinCalls += 1;
      }}
      onApple={() => {
        appleCalls += 1;
      }}
      onSocialRegister={() => {
        socialRegisterCalls += 1;
      }}
    />
  ));

  const checkbox = h.getByTestId('register-terms-checkbox');
  expect(checkbox.props.accessibilityState.checked).toBe(false);

  const emailHelper = h.getByTestId('register-email-input-helper');
  expect(h.getTextContent(emailHelper)).toBe(
    'Herhangi bir e-posta adresi kullanabilirsiniz.'
  );

  h.fireChangeText('register-name-input', 'Ahmet Yılmaz');
  h.fireChangeText('register-email-input', 'Ahmet.Yilmaz@itu.edu.tr');
  h.fireChangeText('register-university-input', 'İTÜ – Bilgisayar Mühendisliği');
  h.fireChangeText('register-password-input', 'GucluSifre2026!');

  await h.firePress('register-submit-button');
  expect(registerCalls).toBe(0);

  const termsErrorNode = h.getByTestId('register-terms-checkbox-error');
  expect(h.getTextContent(termsErrorNode)).toBe(
    'Devam etmek için koşulları onaylaman gerekiyor'
  );

  await h.firePress('social-button-github');
  await h.firePress('social-button-google');
  await h.firePress('social-button-linkedin');
  await h.firePress('social-button-apple');

  expect(githubCalls).toBe(0);
  expect(googleCalls).toBe(0);
  expect(linkedinCalls).toBe(0);
  expect(appleCalls).toBe(0);
  expect(socialRegisterCalls).toBe(0);
});

test('RegisterScreen Legal Modal: tapping Kullanım Koşulları and Gizlilik Politikası opens modal without losing form state', async () => {
  const h = createTestHarness(() => <RegisterScreen onRegister={() => {}} />);

  h.fireChangeText('register-name-input', 'Zeynep Kaya');
  h.fireChangeText('register-email-input', 'zeynep@itu.edu.tr');

  await h.firePress('register-terms-link');
  const modalTitle = h.getByTestId('legal-modal-title');
  expect(h.getTextContent(modalTitle)).toBe('Kullanım Koşulları');

  await h.firePress('legal-modal-close');
  expect(h.queryByTestId('legal-modal-card')).toBe(null);
  expect(h.getByTestId('register-name-input').props.value).toBe('Zeynep Kaya');
  expect(h.getByTestId('register-email-input').props.value).toBe('zeynep@itu.edu.tr');

  await h.firePress('register-privacy-link');
  expect(h.getTextContent(h.getByTestId('legal-modal-title'))).toBe(
    'Gizlilik Politikası'
  );
  await h.firePress('legal-modal-close');
});

test('RegisterScreen Terms Gate: checking checkbox enables email & social registration and records termsAcceptedAt + termsVersion', async () => {
  let payloadReceived: any = null;
  let githubMetaReceived: any = null;

  const h = createTestHarness(() => (
    <RegisterScreen
      onRegister={(data) => {
        payloadReceived = data;
      }}
      onGitHub={(meta) => {
        githubMetaReceived = meta;
      }}
    />
  ));

  h.fireChangeText('register-name-input', '  Ahmet Yılmaz ');
  h.fireChangeText('register-email-input', ' AHMET@ITU.EDU.TR ');
  h.fireChangeText('register-university-input', ' İTÜ – Bilgisayar Müh. ');
  h.fireChangeText('register-password-input', 'GucluSifre2026!');

  await h.firePress('register-terms-checkbox');
  expect(h.getByTestId('register-terms-checkbox').props.accessibilityState.checked).toBe(true);
  expect(h.queryByTestId('register-terms-checkbox-error')).toBe(null);

  await h.firePress('register-submit-button');
  expect(payloadReceived).toBeTruthy();
  expect(payloadReceived.name).toBe('Ahmet Yılmaz');
  expect(payloadReceived.email).toBe('ahmet@itu.edu.tr');
  expect(payloadReceived.university).toBe('İTÜ – Bilgisayar Müh.');
  expect(payloadReceived.acceptedTerms).toBe(true);
  expect(payloadReceived.termsVersion).toBe('2026.1');
  expect(typeof payloadReceived.termsAcceptedAt).toBe('string');

  await h.firePress('social-button-github');
  expect(githubMetaReceived).toBeTruthy();
  expect(githubMetaReceived.acceptedTerms).toBe(true);
  expect(githubMetaReceived.termsVersion).toBe('2026.1');
});

test('ProjectDetailScreen: solid CTA button (no seam/lightning), sentence-case headers, deduplicated owner in Mevcut ekip, unclipped 48x48dp contact button', () => {
  const h = createTestHarness(() => <ProjectDetailScreen />);

  const applyBtn = h.getByTestId('project-detail-apply-button');
  expect(applyBtn.props.flattenedStyle.backgroundColor).toBe(DesignTokens.brand.orange);
  expect(h.getTextContent(applyBtn)).toBe('Hemen başvur');

  const flashIcons = h.findAll(
    (n) => n.type === 'Ionicons' && n.props.name === 'flash'
  );
  expect(flashIcons.length).toBe(0);

  expect(h.queryAllByText('Proje açıklaması').length).toBe(1);
  expect(h.queryAllByText('Teknolojiler').length).toBe(1);
  expect(h.queryAllByText('Açık pozisyonlar').length).toBe(1);
  expect(h.queryAllByText('Mevcut ekip').length).toBe(1);

  const selinMatches = h.queryAllByText('Selin Kaya');
  expect(selinMatches.length).toBe(1);

  const ownerTrigger = h.getByTestId('project-owner-profile-trigger');
  const contactBtn = h.getByTestId('project-owner-contact-button');
  expect(ownerTrigger.props.flattenedStyle.flex).toBe(1);
  expect(contactBtn.props.flattenedStyle.width).toBe(48);
  expect(contactBtn.props.flattenedStyle.height).toBe(48);
  expect(contactBtn.props.flattenedStyle.flexShrink).toBe(0);
});

test('WelcomeScreen: renders TeamLinkLogo and CTA button without duplicate TeamLink title or tagline', () => {
  let finished = false;
  const h = createTestHarness(() => (
    <WelcomeScreen onFinish={() => { finished = true; }} />
  ));

  expect(h.getByTestId('welcome-screen')).toBeTruthy();
  expect(h.queryAllByText('TEAMLINK').length).toBe(1);
  expect(h.queryAllByText('TeamLink').length).toBe(0);
  expect(h.queryAllByText('Geleceği birlikte inşa et').length).toBe(0);

  h.firePress('welcome-start-button');
  expect(finished).toBe(true);
});

test('WelcomeScreen: "Demoyu dene" button calls onDemo and keeps the normal login entry', () => {
  let demo = false;
  let finished = false;
  const h = createTestHarness(() => (
    <WelcomeScreen onFinish={() => { finished = true; }} onDemo={() => { demo = true; }} />
  ));

  expect(h.queryAllByText('Demoyu dene').length).toBe(1);
  h.firePress('welcome-demo-button');
  expect(demo).toBe(true);
  h.firePress('welcome-start-button');
  expect(finished).toBe(true);
});

export { runSuite };
