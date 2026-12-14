import React, { useState, useMemo } from 'react';
import {
  View,
  Text,
  ScrollView,
  Pressable,
  StyleSheet,
  Share,
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { Spacing, Radius, Sizing } from '../../theme/spacing';
import { Typography, MAX_FONT_SIZE_MULTIPLIER } from '../../theme/typography';
import {
  AppBackground,
  ScreenHeader,
  SectionHeader,
  Chip,
  Card,
  ActionBar,
  Button,
  UserAvatar,
  ApplicationModal,
  ContactBottomSheet,
} from '../../components';
import { useGlobalState } from '../../context';
import { makeStyles } from '@/theme/makeStyles';
import { useTokens } from '@/context/ThemeContext';

export interface ProjectDetail {
  id: string;
  title: string;
  category: string;
  description: string;
  fullDescription: string;
  owner: {
    id: string;
    name: string;
    avatar?: string;
    title: string;
    university: string;
    rating?: number;
    projectCount?: number;
  };
  skills: string[];
  roles: {
    title: string;
    description: string;
    filled: boolean;
  }[];
  teamSize: number;
  currentMembers: {
    id: string;
    name: string;
    avatar?: string;
    role: string;
  }[];
  timeline: string;
  commitment: string;
  location: 'remote' | 'onsite' | 'hybrid';
  createdAt: string;
  applicantCount: number;
  questions?: string[];
  type?: string;
  companyName?: string;
  duration?: string;
  benefits?: string[];
  githubRepo?: string;
  applicationMethod?: 'in_app' | 'external';
  externalUrl?: string;
}

export interface ProjectDetailScreenProps {
  project?: ProjectDetail;
  projectId?: string;
  onBack?: () => void;
  onApply?: (roleTitle?: string, message?: string, answers?: Record<number, string>) => void;
  onContactOwner?: () => void;
  onContact?: () => void;
  onShare?: () => void;
  onOwnerPress?: (owner: ProjectDetail['owner']) => void;
}

export const ProjectDetailScreen: React.FC<ProjectDetailScreenProps> = ({
  project: propProject,
  projectId,
  onBack,
  onApply,
  onContactOwner,
  onContact,
  onShare,
  onOwnerPress,
}) => {
    const tokens = useTokens();
    const styles = useStyles();
  const [selectedRole, setSelectedRole] = useState<string | null>(null);
  const [showApplyModal, setShowApplyModal] = useState(false);
  const [showContactSheet, setShowContactSheet] = useState(false);

  let globalProjects: any[] = [];
  let me: any = null;
  try {
    const gs: any = useGlobalState();
    globalProjects = gs?.state?.projects || gs?.projects || [];
    me = gs?.state?.user ?? null;
  } catch {
    // Allow standalone rendering in unit/component tests without GlobalStateProvider
  }

  const project: ProjectDetail = useMemo(() => {
    if (propProject) return propProject;
    if (projectId && globalProjects.length > 0) {
      const found = globalProjects.find((p: any) => String(p.id) === String(projectId));
      if (found) {
        const isReal = Boolean(found.fromServer) || !String(found.id).startsWith('p');
        return {
          ...SAMPLE_PROJECT,
          ...found,
          title: found.title || found.name,
          fullDescription: found.fullDescription || found.description || '',
          owner: found.owner || {
            id: found.ownerId || '',
            name: found.ownerName || 'Proje sahibi',
            title: found.companyName || '',
            university: '',
          },
          skills: found.skills || found.stack || found.technologies || [],
          questions: (found.customQuestions || []).map((q: any) => q.text),
          type: found.seekingType === 'company' || found.projectType === 'company' ? 'corporate' : found.type,
          applicationMethod: found.externalLink ? 'external' : 'in_app',
          externalUrl: found.externalLink,
          applicantCount: isReal ? 0 : SAMPLE_PROJECT.applicantCount,
          timeline: found.duration || (isReal ? '' : SAMPLE_PROJECT.timeline),
          roles: Array.isArray(found.roles)
            ? found.roles.map((r: any) =>
                typeof r === 'string'
                  ? { title: r, description: 'Orta seviye', filled: false }
                  : {
                      title: r.title || r.role || 'Üye',
                      description: r.description || r.level || 'Orta seviye',
                      filled: Boolean(r.filled),
                    }
              )
            : SAMPLE_PROJECT.roles,
          currentMembers: found.currentMembers || (found.members || []).map((m: any) => ({ id: m.id, name: m.name, role: m.role })),
        };
      }
    }
    return SAMPLE_PROJECT;
  }, [propProject, projectId, globalProjects]);

  const handleShare = async () => {
    try {
      await Share.share({
        message: `${project.title} projesine göz at! TeamLink'te takım arkadaşı arıyorlar.`,
        title: project.title,
      });
      onShare?.();
    } catch {
      // Ignore share cancellation
    }
  };

  const handleRoleSelect = (roleTitle: string, isFilled: boolean) => {
    if (isFilled) return;
    setSelectedRole(roleTitle);
    setShowApplyModal(true);
  };

  // Deduplicate owner from currentMembers so the same person does not appear twice
  const additionalMembers = useMemo(() => {
    const members = project.currentMembers || [];
    return members.filter(
      (m) =>
        m.id !== project.owner.id &&
        m.name.trim().toLowerCase() !== project.owner.name.trim().toLowerCase()
    );
  }, [project.currentMembers, project.owner.id, project.owner.name]);

  const isCorporate = project.type === 'corporate';
  const roleTitles = useMemo(
    () => (project.roles || []).map((r) => r.title),
    [project.roles]
  );

  return (
    <AppBackground>
      <View style={styles.screen} testID="project-detail-screen">
        <ScreenHeader
          testID="project-detail-header"
          onBackPress={onBack}
          rightAction={
            <Pressable
              testID="project-detail-share"
              onPress={handleShare}
              accessibilityRole="button"
              accessibilityLabel="Projeyi paylaş"
              style={({ pressed }) => [
                styles.headerIconBtn,
                pressed && styles.headerIconBtnPressed,
              ]}
            >
              <Ionicons
                name="share-outline"
                size={Sizing.iconMd}
                color={tokens.text.primary}
              />
            </Pressable>
          }
        />

        <ScrollView
          style={styles.scrollView}
          contentContainerStyle={styles.scrollContent}
          showsVerticalScrollIndicator={false}
        >
          {/* Hero Summary Block (Flat surface, no bright blue gradient) */}
          <View style={styles.heroSection}>
            <View style={styles.badgeRow}>
              <Chip
                label={isCorporate ? 'Kurumsal' : project.category || 'Yazılım'}
                tone="accent"
              />
              {project.timeline ? (
                <Chip label={project.timeline} tone="neutral" />
              ) : null}
            </View>

            <Text
              testID="project-detail-title"
              maxFontSizeMultiplier={MAX_FONT_SIZE_MULTIPLIER}
              style={styles.projectTitle}
            >
              {project.title}
            </Text>

            {isCorporate && project.companyName ? (
              <View style={styles.companyRow}>
                <Ionicons
                  name="business-outline"
                  size={Sizing.iconSm}
                  color={tokens.text.secondary}
                />
                <Text
                  maxFontSizeMultiplier={MAX_FONT_SIZE_MULTIPLIER}
                  style={styles.companyText}
                >
                  {project.companyName}
                </Text>
              </View>
            ) : null}
          </View>

          {/* Proje açıklaması */}
          <View style={styles.section}>
            <SectionHeader title="Proje açıklaması" />
            <Card>
              <Text
                maxFontSizeMultiplier={MAX_FONT_SIZE_MULTIPLIER}
                style={styles.descriptionText}
              >
                {project.fullDescription || project.description}
              </Text>
            </Card>
          </View>

          {/* Kazanımlar (varsa) */}
          {project.benefits && project.benefits.length > 0 ? (
            <View style={styles.section}>
              <SectionHeader title="Proje kazanımları" />
              <View style={styles.chipsWrap}>
                {project.benefits.map((benefit, index) => (
                  <Chip key={index} label={benefit} tone="accent" />
                ))}
              </View>
            </View>
          ) : null}

          {/* Teknolojiler */}
          <View style={styles.section}>
            <SectionHeader title="Teknolojiler" />
            <View style={styles.chipsWrap} testID="project-detail-skills">
              {(project.skills || []).map((skill, index) => (
                <Chip key={index} label={skill} tone="neutral" />
              ))}
            </View>
          </View>

          {/* Açık pozisyonlar */}
          <View style={styles.section}>
            <SectionHeader title="Açık pozisyonlar" />
            <View style={styles.stackList} testID="project-detail-roles">
              {(project.roles || []).map((role, index) => (
                <Card
                  key={index}
                  testID={`role-card-${index}`}
                  onPress={
                    role.filled
                      ? undefined
                      : () => handleRoleSelect(role.title, role.filled)
                  }
                  accessibilityLabel={`${role.title}${
                    role.description ? `, ${role.description}` : ''
                  }`}
                >
                  <View style={styles.roleRow}>
                    <View style={styles.roleIconBox}>
                      <Ionicons
                        name="briefcase-outline"
                        size={Sizing.iconMd}
                        color={tokens.brand.orange}
                      />
                    </View>
                    <View style={styles.roleTextContainer}>
                      <Text
                        maxFontSizeMultiplier={MAX_FONT_SIZE_MULTIPLIER}
                        numberOfLines={1}
                        style={[
                          styles.roleTitle,
                          role.filled && styles.roleTitleFilled,
                        ]}
                      >
                        {role.title}
                      </Text>
                      {role.description ? (
                        <Text
                          maxFontSizeMultiplier={MAX_FONT_SIZE_MULTIPLIER}
                          numberOfLines={1}
                          style={styles.roleLevel}
                        >
                          {role.description}
                        </Text>
                      ) : null}
                    </View>
                    {role.filled ? (
                      <Chip label="Dolu" tone="neutral" />
                    ) : (
                      <Ionicons
                        name="chevron-forward"
                        size={Sizing.iconMd}
                        color={tokens.text.tertiary}
                      />
                    )}
                  </View>
                </Card>
              ))}
            </View>
          </View>

          {/* Mevcut ekip (Proje Sahibi + diğer ekip üyeleri tek bölümde, tekrarsız) */}
          <View style={styles.section} testID="project-detail-team-section">
            <SectionHeader title="Mevcut ekip" />
            <View style={styles.stackList}>
              <Card testID="project-owner-card">
                <View style={styles.teamMemberRow}>
                  <Pressable
                    testID="project-owner-profile-trigger"
                    onPress={() => onOwnerPress?.(project.owner)}
                    accessibilityRole="button"
                    accessibilityLabel={`${project.owner.name}, Proje Sahibi`}
                    style={styles.ownerMainTap}
                  >
                    <UserAvatar
                      name={project.owner.name}
                      source={project.owner.avatar}
                      size="lg"
                      status="online"
                      showStatus
                    />
                    <View style={styles.memberInfoCol}>
                      <View style={styles.memberNameBadgeRow}>
                        <Text
                          testID="project-owner-name"
                          maxFontSizeMultiplier={MAX_FONT_SIZE_MULTIPLIER}
                          numberOfLines={1}
                          ellipsizeMode="tail"
                          style={styles.memberName}
                        >
                          {project.owner.name}
                        </Text>
                      </View>
                      <Text
                        maxFontSizeMultiplier={MAX_FONT_SIZE_MULTIPLIER}
                        numberOfLines={1}
                        style={styles.memberRoleText}
                      >
                        {project.owner.title || 'Proje Sahibi'}
                      </Text>
                      <View style={styles.ownerBadgeWrapper}>
                        <Chip label="Proje Sahibi" tone="accent" />
                      </View>
                    </View>
                  </Pressable>

                  <Pressable
                    testID="project-owner-contact-button"
                    onPress={() => {
                      setShowContactSheet(true);
                      onContactOwner?.();
                    }}
                    accessibilityRole="button"
                    accessibilityLabel="Proje sahibine mesaj gönder"
                    style={({ pressed }) => [
                      styles.contactButton,
                      pressed && styles.contactButtonPressed,
                    ]}
                  >
                    <Ionicons
                      name="chatbubble-outline"
                      size={Sizing.iconMd}
                      color={tokens.brand.orange}
                    />
                  </Pressable>
                </View>
              </Card>

              {additionalMembers.map((member) => (
                <Card key={member.id} testID={`team-member-${member.id}`}>
                  <View style={styles.teamMemberRow}>
                    <View style={styles.ownerMainTap}>
                      <UserAvatar
                        name={member.name}
                        source={member.avatar}
                        size="md"
                      />
                      <View style={styles.memberInfoCol}>
                        <Text
                          maxFontSizeMultiplier={MAX_FONT_SIZE_MULTIPLIER}
                          numberOfLines={1}
                          style={styles.memberName}
                        >
                          {member.name}
                        </Text>
                        <Text
                          maxFontSizeMultiplier={MAX_FONT_SIZE_MULTIPLIER}
                          numberOfLines={1}
                          style={styles.memberRoleText}
                        >
                          {member.role}
                        </Text>
                      </View>
                    </View>
                  </View>
                </Card>
              ))}
            </View>
          </View>
        </ScrollView>

        {/* Bottom Primary CTA Bar */}
        <ActionBar testID="project-detail-action-bar">
          <Button
            testID="project-detail-apply-button"
            title="Hemen başvur"
            variant="primary"
            onPress={() => setShowApplyModal(true)}
          />
        </ActionBar>

        {/* Application Modal */}
        <ApplicationModal
          visible={showApplyModal}
          onClose={() => setShowApplyModal(false)}
          projectTitle={project.title}
          projectId={project.id}
          roles={roleTitles}
          externalLink={
            project.applicationMethod === 'external'
              ? project.externalUrl
              : undefined
          }
          onSuccess={() => {
            onApply?.(selectedRole || roleTitles[0] || '', '');
          }}
        />

        {/* Contact Owner Sheet */}
        <ContactBottomSheet
          visible={showContactSheet}
          onClose={() => setShowContactSheet(false)}
          onDirectMessage={() => {
            onContactOwner?.();
            onContact?.();
          }}
          ownerEmail="iletisim@teamlink.app"
        />
      </View>
    </AppBackground>
  );
};

const SAMPLE_PROJECT: ProjectDetail = {
  id: '1',
  title: 'AI Destekli Kampüs Asistanı',
  category: 'Yapay Zeka',
  description:
    'Üniversite öğrencilerinin ders programı, yemekhane menüsü ve etkinlikleri takip edebileceği akıllı asistan.',
  fullDescription:
    'Bu proje, üniversite öğrencilerinin günlük kampüs hayatını kolaylaştırmak için tasarlanmış kapsamlı bir mobil uygulama projesidir. Doğal dil işleme (NLP) kullanarak öğrencilerin sorularını yanıtlayan bir chatbot, kişiselleştirilmiş ders programı takibi ve kampüs içi etkinlik bildirimleri içermektedir.',
  owner: {
    id: 'owner1',
    name: 'Selin Kaya',
    title: 'Proje Sahibi',
    university: 'İTÜ • Bilgisayar Mühendisliği',
    rating: 4.9,
    projectCount: 5,
  },
  skills: ['Python', 'FastAPI', 'OpenAI API', 'PostgreSQL'],
  roles: [
    {
      title: 'Backend Dev',
      description: 'Orta seviye',
      filled: false,
    },
    {
      title: 'ML Engineer',
      description: 'İleri seviye',
      filled: false,
    },
  ],
  teamSize: 4,
  currentMembers: [
    { id: 'owner1', name: 'Selin Kaya', role: 'Proje Sahibi (Admin)' },
  ],
  timeline: '3 Ay',
  commitment: 'Haftada 10-15 saat',
  location: 'remote',
  createdAt: '3 gün önce',
  applicantCount: 7,
  questions: [
    'Daha önce benzer bir projede yer aldın mı?',
    'Haftalık ortalama kaç saat ayırabilirsin?',
  ],
};

const useStyles = makeStyles((tokens) => ({
  screen: {
    flex: 1,
  },
  headerIconBtn: {
    width: Sizing.minTouchTarget,
    height: Sizing.minTouchTarget,
    minWidth: Sizing.minTouchTarget,
    minHeight: Sizing.minTouchTarget,
    borderRadius: Sizing.minTouchTarget / 2,
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: -Spacing.sm,
  },
  headerIconBtnPressed: {
    backgroundColor: tokens.bg.surface,
  },
  scrollView: {
    flex: 1,
  },
  scrollContent: {
    paddingHorizontal: Spacing.screenPadding,
    paddingTop: Spacing.md,
    paddingBottom: Spacing.xxxxl,
  },
  heroSection: {
    marginBottom: Spacing.sectionGap,
  },
  badgeRow: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: Spacing.sm,
    marginBottom: Spacing.md,
  },
  projectTitle: {
    ...Typography.headline,
    color: tokens.text.primary,
  },
  companyRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: Spacing.sm,
    marginTop: Spacing.sm,
  },
  companyText: {
    ...Typography.body,
    color: tokens.text.secondary,
  },
  section: {
    marginBottom: Spacing.sectionGap,
  },
  descriptionText: {
    ...Typography.body,
    color: tokens.text.primary,
  },
  chipsWrap: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: Spacing.sm,
  },
  stackList: {
    gap: Spacing.md,
  },
  roleRow: {
    flexDirection: 'row',
    alignItems: 'center',
    minHeight: Sizing.minTouchTarget,
  },
  roleIconBox: {
    width: Sizing.avatarMd,
    height: Sizing.avatarMd,
    borderRadius: Radius.sm,
    backgroundColor: tokens.brand.orangeMuted,
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: Spacing.md,
  },
  roleTextContainer: {
    flex: 1,
    marginRight: Spacing.md,
  },
  roleTitle: {
    ...Typography.bodyStrong,
    color: tokens.text.primary,
  },
  roleTitleFilled: {
    color: tokens.text.tertiary,
    textDecorationLine: 'line-through',
  },
  roleLevel: {
    ...Typography.caption,
    color: tokens.text.secondary,
    marginTop: Spacing.xs,
  },
  teamMemberRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  ownerMainTap: {
    flex: 1,
    flexDirection: 'row',
    alignItems: 'center',
    marginRight: Spacing.md,
  },
  memberInfoCol: {
    flex: 1,
    marginLeft: Spacing.md,
  },
  memberNameBadgeRow: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  memberName: {
    ...Typography.bodyStrong,
    color: tokens.text.primary,
    flexShrink: 1,
  },
  memberRoleText: {
    ...Typography.caption,
    color: tokens.text.secondary,
    marginTop: Spacing.xs,
  },
  ownerBadgeWrapper: {
    marginTop: Spacing.sm,
  },
  contactButton: {
    width: Sizing.minTouchTarget,
    height: Sizing.minTouchTarget,
    minWidth: Sizing.minTouchTarget,
    minHeight: Sizing.minTouchTarget,
    borderRadius: Radius.md,
    backgroundColor: tokens.brand.orangeMuted,
    borderWidth: 1,
    borderColor: tokens.brand.orange,
    alignItems: 'center',
    justifyContent: 'center',
    flexShrink: 0,
  },
  contactButtonPressed: {
    backgroundColor: tokens.bg.elevated,
  },
}));

export default ProjectDetailScreen;
