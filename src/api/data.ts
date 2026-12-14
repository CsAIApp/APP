/**
 * Uygulama verisi: projeler, kullanıcılar, mesajlar, başvurular.
 *
 * Sunucuda bir uç henüz yoksa (404) çağıran taraf `null` alır ve ekranda
 * açıkça "örnek" etiketli demo verisi gösterir.
 */
import { ApiError, apiRequest, isApiConfigured } from './client';
import type { Project, ProjectRole, User } from '@/context/GlobalStateContext';

export type LookingFor = 'project' | 'teammate' | 'company' | 'hackathon';
export type SeekingType = 'project' | 'company' | 'hackathon';

export const SEEKING_LABELS: Record<SeekingType, string> = {
    project: 'Proje için ekip arkadaşı aranıyor',
    company: 'Şirket için ekip arkadaşı aranıyor',
    hackathon: 'Hackathon için ekip arkadaşı aranıyor',
};

export type ServerProfile = {
    id: string;
    email?: string;
    fullName: string;
    title?: string | null;
    bio?: string | null;
    skills: string[];
    avatarUrl?: string | null;
    lookingFor?: LookingFor | null;
    profileCompleted?: boolean;
};

type ServerProject = {
    id: number;
    title: string;
    description: string;
    ownerId?: string;
    ownerName?: string;
    createdAt: string;
    category?: string | null;
    technologies?: string[];
    candidateQuestions?: string[];
    externalLink?: string | null;
    seekingType?: SeekingType | null;
    roles?: string[];
};

/** 404 → null (uç henüz yok); diğer hatalar aynen fırlatılır. */
async function optional<T>(p: Promise<T>): Promise<T | null> {
    try {
        return await p;
    } catch (e) {
        if (e instanceof ApiError && (e.status === 404 || e.status === 405)) return null;
        throw e;
    }
}

export function profileToUser(p: ServerProfile): User {
    const name = p.fullName && p.fullName !== '**' ? p.fullName : '';
    return {
        id: p.id,
        name,
        email: p.email ?? '',
        bio: p.bio ?? '',
        title: p.title ?? '',
        skills: p.skills ?? [],
        activityScore: 0,
        avatar: p.avatarUrl ?? undefined,
        lookingFor: p.lookingFor ?? undefined,
        // Sunucu bayrağı ya da alanların dolu olması (eski hesaplarda bayrak false kalmış olabilir)
        profileCompleted:
            Boolean(p.profileCompleted) || Boolean(name && (p.title ?? '').trim() && (p.skills ?? []).length > 0),
    };
}

function toProject(p: ServerProject): Project {
    const roles: ProjectRole[] = (p.roles ?? []).map((r) => ({ title: r, level: '', open: true }));
    return {
        id: String(p.id),
        name: p.title,
        category: p.category || 'Genel',
        status: 'active',
        description: p.description,
        ownerId: p.ownerId ?? '',
        ownerName: p.ownerName ?? '',
        roles,
        stack: p.technologies ?? [],
        members: p.ownerId ? [{ id: p.ownerId, name: p.ownerName ?? '', role: 'Proje Sahibi' }] : [],
        teamSize: 1,
        externalLink: p.externalLink ?? undefined,
        customQuestions: (p.candidateQuestions ?? []).map((text, i) => ({ id: i + 1, text, isRequired: false })),
        projectType: p.seekingType === 'company' ? 'company' : 'individual',
        seekingType: p.seekingType ?? 'project',
        applicants: [],
        createdAt: Date.parse(p.createdAt) || Date.now(),
        fromServer: true,
    };
}

export async function fetchMyProfile(): Promise<User> {
    return profileToUser(await apiRequest<ServerProfile>('/api/users/me'));
}

export async function updateMyProfile(patch: Partial<{
    fullName: string;
    title: string;
    bio: string;
    skills: string[];
    avatarUrl: string;
    lookingFor: LookingFor;
}>): Promise<User | null> {
    const res = await apiRequest<ServerProfile | { message?: string }>('/api/users/me', {
        method: 'PUT',
        body: patch,
    });
    return res && typeof res === 'object' && 'id' in res ? profileToUser(res as ServerProfile) : null;
}

export async function fetchProjects(seeking?: SeekingType): Promise<Project[]> {
    const q = seeking ? `?seeking=${seeking}` : '';
    const list = await apiRequest<ServerProject[]>(`/api/projects${q}`, { auth: false });
    return (list ?? []).map(toProject);
}

export async function createProject(input: {
    title: string;
    description: string;
    category?: string;
    technologies: string[];
    candidateQuestions: string[];
    externalLink?: string;
    seekingType: SeekingType;
    roles: string[];
}): Promise<string | null> {
    const res = await apiRequest<{ projectId?: number }>('/api/projects', {
        method: 'POST',
        body: { ...input, budget: 0 },
    });
    return res?.projectId != null ? String(res.projectId) : null;
}

export async function applyToProject(projectId: string, message: string): Promise<void> {
    await apiRequest('/api/applications', {
        method: 'POST',
        body: { projectId: Number(projectId), message },
    });
}

/** Diğer kullanıcılar (ekip arkadaşı önerileri). Uç yoksa null. */
export async function fetchUsers(filter?: { skill?: string; lookingFor?: LookingFor }): Promise<User[] | null> {
    const params: string[] = [];
    if (filter?.skill) params.push(`skill=${encodeURIComponent(filter.skill)}`);
    if (filter?.lookingFor) params.push(`lookingFor=${filter.lookingFor}`);
    const list = await optional(
        apiRequest<ServerProfile[]>(`/api/users${params.length ? `?${params.join('&')}` : ''}`),
    );
    return list ? list.map(profileToUser) : null;
}

export type Conversation = {
    userId: string;
    fullName: string;
    avatarUrl?: string | null;
    lastMessage: string;
    lastAt: string;
    unread: number;
};

export type ServerMessage = { id: number | string; senderId: string; receiverId: string; content: string; sentAt: string };

export function fetchConversations(): Promise<Conversation[] | null> {
    return optional(apiRequest<Conversation[]>('/api/messages/conversations'));
}

export function fetchMessages(userId: string, after?: string): Promise<ServerMessage[] | null> {
    const q = after ? `?after=${encodeURIComponent(after)}` : '';
    return optional(apiRequest<ServerMessage[]>(`/api/messages/${encodeURIComponent(userId)}${q}`));
}

export async function sendMessage(receiverId: string, content: string): Promise<void> {
    await apiRequest('/api/messages', { method: 'POST', body: { receiverId, content } });
}

export { isApiConfigured };
