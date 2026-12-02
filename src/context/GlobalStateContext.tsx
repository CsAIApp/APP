import React, { createContext, useContext, useState, useEffect } from 'react';
import AsyncStorage from '@react-native-async-storage/async-storage';

export interface ProjectRole {
    title: string;
    level: string;
    open: boolean;
}

export interface ProjectMember {
    id: string;
    name: string;
    role: string;
}

export interface Applicant {
    id: string;
    userId: string;
    userName: string;
    userEmail: string;
    answers: Record<string, string>;
    status: 'pending' | 'accepted' | 'rejected';
    appliedAt: number;
    isSelected?: boolean;
}

export interface Project {
    id: string;
    name: string;
    category: string;
    status: 'idea' | 'active' | 'completed';
    description: string;
    ownerId: string;
    ownerName: string;
    roles: ProjectRole[];
    stack: string[];
    members: ProjectMember[];
    teamSize: number;
    duration?: string;
    teamCapacity?: number;
    isPrivate?: boolean;
    requireNda?: boolean;
    projectType?: 'company' | 'individual';
    companyName?: string;
    evaluationType?: string;
    externalLink?: string;
    githubRepo?: string;
    customQuestions?: { id: number; text: string; isRequired: boolean }[];
    hideProjectFromApplicant?: boolean;
    hideProfileFromCreator?: boolean;
    admins?: string[];
    applicants?: Applicant[];
    createdAt: number;
}

export interface User {
    id: string;
    name: string;
    email: string;
    bio: string;
    skills: string[];
    activityScore: number;
    avatar?: string;
}

export interface Message {
    id: string;
    senderId: string;
    text: string;
    time: number;
    status: 'sent' | 'delivered' | 'read';
}

export interface Thread {
    id: string;
    type: 'dm' | 'room';
    participants: string[];
    projectRef?: string;
    messages: Message[];
    createdAt: number;
}

export interface Application {
    projectId: string;
    status: 'pending' | 'accepted' | 'rejected';
    date: number;
}

export interface Notification {
    id: string;
    type: string;
    title: string;
    message: string;
    date: number;
    read: boolean;
}

export interface AppState {
    user: User | null;
    projects: Project[];
    myProjects: Project[];
    applications: Application[];
    messages: Thread[];
    notifications: Notification[];
    currentProject: Project | null;
    currentThread: Thread | null;
    searchQuery: string;
    filters: { category: string; status: string };
}

const MOCK_PROJECTS: Project[] = [
    {
        id: 'p1', name: 'AI Haber Özet Botu',
        category: 'AI/ML', status: 'active',
        description: 'GPT API kullanarak haber başlıklarını özetleyen ve kişiselleştiren bir bot geliştiriyoruz.',
        ownerId: 'u2', ownerName: 'Selin Kaya',
        roles: [{ title: 'Backend Dev', level: 'Orta', open: true },
        { title: 'ML Engineer', level: 'İleri', open: true }],
        stack: ['Python', 'FastAPI', 'OpenAI API', 'PostgreSQL'],
        members: [{ id: 'u2', name: 'Selin Kaya', role: 'Proje Sahibi' }],
        teamSize: 4, teamCapacity: 6, duration: '6 Ay', projectType: 'company', admins: ['u2'], applicants: [], isPrivate: false, createdAt: Date.now() - 86400000 * 3
    },
    {
        id: 'p2', name: 'Kampüs Etkinlik Uygulaması',
        category: 'Mobil', status: 'active',
        description: 'Üniversite öğrencileri için etkinlik keşfi ve kayıt yönetimi.',
        ownerId: 'u3', ownerName: 'Emre Demir',
        roles: [{ title: 'Flutter Dev', level: 'Orta', open: true },
        { title: 'UI Designer', level: 'Başlangıç', open: false }],
        stack: ['Flutter', 'Firebase', 'Figma'],
        members: [{ id: 'u3', name: 'Emre Demir', role: 'Proje Sahibi' },
        { id: 'u4', name: 'Zeynep Arslan', role: 'UI Designer' }],
        teamSize: 3, teamCapacity: 5, duration: '3 Ay', projectType: 'individual', admins: ['u3'], applicants: [], isPrivate: false, createdAt: Date.now() - 86400000 * 7
    },
    {
        id: 'p3', name: 'Blockchain Sertifikasyon Sistemi',
        category: 'Web', status: 'idea',
        description: 'Diploma ve sertifikaların blockchain üzerinde doğrulanması.',
        ownerId: 'u5', ownerName: 'Mert Öztürk',
        roles: [{ title: 'Solidity Dev', level: 'İleri', open: true },
        { title: 'React Dev', level: 'Orta', open: true },
        { title: 'DevOps', level: 'Orta', open: true }],
        stack: ['Solidity', 'React', 'Node.js', 'Ethereum'],
        members: [{ id: 'u5', name: 'Mert Öztürk', role: 'Proje Sahibi' }],
        teamSize: 5, teamCapacity: 8, duration: '1 Yıl', projectType: 'company', admins: ['u5'], applicants: [], isPrivate: false, createdAt: Date.now() - 86400000 * 1
    }
];

const MOCK_USER: User = {
    id: 'u1', name: 'Ahmet Yılmaz',
    email: 'ahmet@example.com',
    bio: 'Full Stack Developer · 3. Sınıf · Bilgisayar Mühendisliği',
    skills: ['React', 'Node.js', 'Python', 'PostgreSQL', 'Docker'],
    activityScore: 75
};

const MOCK_MESSAGES: Thread[] = [
    {
        id: 't1', type: 'dm',
        participants: ['u1', 'u2'],
        messages: [
            {
                id: 'm1', senderId: 'u2', text: 'Merhaba! AI projesine başvurunu gördüm.',
                time: Date.now() - 3600000, status: 'read'
            },
            {
                id: 'm2', senderId: 'u1', text: 'Merhaba Selin, evet çok ilgimi çekti!',
                time: Date.now() - 3500000, status: 'read'
            }
        ],
        createdAt: Date.now() - 3600000
    }
];

const DEFAULT_STATE: AppState = {
    user: MOCK_USER,
    projects: MOCK_PROJECTS,
    myProjects: [],
    applications: [],
    messages: MOCK_MESSAGES,
    notifications: [],
    currentProject: null,
    currentThread: null,
    searchQuery: '',
    filters: { category: 'all', status: 'all' }
};

interface GlobalStateContextData {
    state: AppState;
    setState: (patch: Partial<AppState>) => void;
    isLoaded: boolean;
}

const GlobalStateContext = createContext<GlobalStateContextData>({
    state: DEFAULT_STATE,
    setState: () => { },
    isLoaded: false,
});

export const GlobalStateProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
    const [state, setFullState] = useState<AppState>(DEFAULT_STATE);
    const [isLoaded, setIsLoaded] = useState(false);

    useEffect(() => {
        const loadState = async () => {
            try {
                const saved = await AsyncStorage.getItem('tl_state');
                if (saved) {
                    setFullState({ ...DEFAULT_STATE, ...JSON.parse(saved) });
                } else {
                    setFullState(DEFAULT_STATE);
                    await AsyncStorage.setItem('tl_state', JSON.stringify(DEFAULT_STATE));
                }
            } catch (error) {
                console.error("Error loading global state", error);
            } finally {
                setIsLoaded(true);
            }
        };
        loadState();
    }, []);

    const setState = async (patch: Partial<AppState>) => {
        setFullState(prev => {
            const newState = { ...prev, ...patch };
            AsyncStorage.setItem('tl_state', JSON.stringify(newState)).catch(e => console.error("Error saving state", e));
            return newState;
        });
    };

    return (
        <GlobalStateContext.Provider value={{ state, setState, isLoaded }}>
            {children}
        </GlobalStateContext.Provider>
    );
};

export const useGlobalState = () => useContext(GlobalStateContext);
