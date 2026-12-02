import React from 'react';
import * as RN from 'react-native';
import { createSuiteRunner, createTestHarness } from './testUtils';
import { ExploreScreen } from '../screens/explore/ExploreScreen';
import { RegisterScreen } from '../screens/auth/RegisterScreen';
import { ProjectDetailScreen, ProjectDetail } from '../screens/project/ProjectDetailScreen';
import {
  MAX_FONT_SIZE_MULTIPLIER,
  MAX_HEADING_FONT_SIZE_MULTIPLIER,
  TypeScale,
} from '../theme/typography';
import { Sizing } from '../theme/spacing';

const { test, expect, runSuite } = createSuiteRunner(
  'LEVEL 4: LAYOUT, PROPORTION & EDGE-CASE MATRIX (Widths 320/360/390/430 x Font Scales 1.0/1.3/2.0)'
);

const WIDTHS = [320, 360, 390, 430];
const FONT_SCALES = [1.0, 1.3, 2.0];

for (const width of WIDTHS) {
  for (const fontScale of FONT_SCALES) {
    test(`Viewport & Font Scale Matrix [${width}dp @ ${fontScale}x]: ExploreScreen, RegisterScreen & ProjectDetailScreen preserve >=13dp font, >=44dp chips, >=48dp touch targets & font caps (1.2/1.4)`, () => {
      (RN as any).__setWindowDimensions({
        width,
        height: 844,
        fontScale,
      });

      const exploreHarness = createTestHarness(() => <ExploreScreen />);
      const regHarness = createTestHarness(() => (
        <RegisterScreen onRegister={() => {}} />
      ));
      const detailHarness = createTestHarness(() => <ProjectDetailScreen />);

      // Verify primary touch targets >= 48dp and filter chips >= 44dp
      const filterPill = exploreHarness.getByTestId('category-pill-Tümü');
      const regSubmit = regHarness.getByTestId('register-submit-button');
      const regCheckbox = regHarness.getByTestId('register-terms-checkbox');
      const detailApply = detailHarness.getByTestId('project-detail-apply-button');
      const detailContact = detailHarness.getByTestId('project-owner-contact-button');

      expect(filterPill.props.flattenedStyle.minHeight).toBeGreaterThanOrEqual(
        Sizing.filterChipHeight
      );
      expect(regSubmit.props.flattenedStyle.minHeight).toBeGreaterThanOrEqual(
        Sizing.minTouchTarget
      );
      expect(regCheckbox.props.flattenedStyle.minHeight).toBeGreaterThanOrEqual(
        Sizing.minTouchTarget
      );
      expect(detailApply.props.flattenedStyle.minHeight).toBeGreaterThanOrEqual(
        Sizing.minTouchTarget
      );
      expect(detailContact.props.flattenedStyle.minHeight).toBeGreaterThanOrEqual(
        Sizing.minTouchTarget
      );

      // Verify all Text nodes across ExploreScreen & ProjectDetailScreen have fontSize >= 13dp and maxFontSizeMultiplier <= 1.4
      const allTexts = [
        ...exploreHarness.findAll((n) => n.type === 'Text'),
        ...detailHarness.findAll((n) => n.type === 'Text'),
      ];
      for (const tNode of allTexts) {
        const fs = tNode.props.flattenedStyle?.fontSize;
        if (typeof fs === 'number') {
          expect(fs).toBeGreaterThanOrEqual(TypeScale.caption);
        }
        if (tNode.props.maxFontSizeMultiplier !== undefined) {
          expect(tNode.props.maxFontSizeMultiplier).toBeLessThanOrEqual(
            MAX_FONT_SIZE_MULTIPLIER
          );
          expect(tNode.props.maxFontSizeMultiplier).toBeGreaterThanOrEqual(
            MAX_HEADING_FONT_SIZE_MULTIPLIER
          );
        }
      }
    });
  }
}

test('Edge-case long Turkish words & 20+ technology chips render cleanly with truncation/wrapping', () => {
  const longTurkishProject: ProjectDetail = {
    id: 'edge-1',
    title:
      'Muvaffakiyetsizleştiricileştiriveremeyebileceklerimizdenmişsinizcesine Disiplinlerarası Mikro Proje Platformu',
    category: 'Kurumsal Yazılım Mimarisi',
    description: 'Kısa açıklama',
    fullDescription:
      'Üniversitelerarası öğrenciler ve yeni mezunlar için geliştirilen yüksek erişilebilirlikli mikro proje ağı.',
    owner: {
      id: 'owner-long',
      name: 'Abdurrahman-Muvaffakiyetsizleştirici Uzunsoyadlıoğlu',
      title:
        'İTÜ Elektrik-Elektronik ve Bilgisayar Mühendisliği Çift Anadal Programı Kıdemli Araştırmacısı',
      university: 'İstanbul Teknik Üniversitesi',
    },
    skills: Array.from({ length: 22 }, (_, i) => `Teknoloji-${i + 1}`),
    roles: [
      {
        title: 'Dağıtık Sistemler ve Bulut Altyapı Kıdemli Geliştiricisi',
        description: 'İleri seviye • Uzaktan çalışma',
        filled: false,
      },
    ],
    teamSize: 6,
    currentMembers: [
      {
        id: 'owner-long',
        name: 'Abdurrahman-Muvaffakiyetsizleştirici Uzunsoyadlıoğlu',
        role: 'Proje Sahibi',
      },
    ],
    timeline: '6 Ay',
    commitment: 'Haftada 20 saat',
    location: 'remote',
    createdAt: 'Bugün',
    applicantCount: 42,
  };

  const h = createTestHarness(() => (
    <ProjectDetailScreen project={longTurkishProject} />
  ));

  const ownerNameNode = h.getByTestId('project-owner-name');
  expect(ownerNameNode.props.numberOfLines).toBe(1);
  expect(ownerNameNode.props.ellipsizeMode).toBe('tail');

  const skillsContainer = h.getByTestId('project-detail-skills');
  expect(skillsContainer.props.flattenedStyle.flexWrap).toBe('wrap');
  expect(skillsContainer.children.length).toBe(22);
});

export { runSuite };
