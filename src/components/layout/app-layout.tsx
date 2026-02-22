'use client';

import { useState } from 'react';
import {
  SidebarProvider,
  Sidebar,
  SidebarHeader,
  SidebarTrigger,
  SidebarContent,
  SidebarMenu,
  SidebarMenuItem,
  SidebarMenuButton,
  SidebarInset,
} from '@/components/ui/sidebar';
import {
  BookOpen,
  Bot,
  CloudUpload,
  Database,
  FileCheck2,
  PlayCircle,
  Terminal,
} from 'lucide-react';
import { EnvironmentSetup } from '../sections/environment-setup';
import { ChatbotCreation } from '../sections/chatbot-creation';
import { MongoDBIntegration } from '../sections/mongodb-integration';
import { CustomizingTheBot } from '../sections/customizing-the-bot';
import { ApiDeployment } from '../sections/api-deployment';
import { ApiTesting } from '../sections/api-testing';
import { LiveDemo } from '../sections/live-demo';

type Section =
  | 'environment'
  | 'chatbot'
  | 'database'
  | 'logic'
  | 'deployment'
  | 'testing'
  | 'live-demo';

const sectionConfig = {
  environment: {
    title: 'Environment Setup',
    icon: Terminal,
    component: EnvironmentSetup,
  },
  chatbot: {
    title: 'Basic Chatbot Creation',
    icon: Bot,
    component: ChatbotCreation,
  },
  database: {
    title: 'MongoDB Integration',
    icon: Database,
    component: MongoDBIntegration,
  },
  logic: {
    title: 'Customizing the Bot',
    icon: BookOpen,
    component: CustomizingTheBot,
  },
  deployment: {
    title: 'API Deployment',
    icon: CloudUpload,
    component: ApiDeployment,
  },
  testing: {
    title: 'API Endpoint Testing',
    icon: FileCheck2,
    component: ApiTesting,
  },
  'live-demo': {
    title: 'Live Demo',
    icon: PlayCircle,
    component: LiveDemo,
  },
};

export function AppLayout() {
  const [activeSection, setActiveSection] = useState<Section>('environment');
  const ActiveComponent = sectionConfig[activeSection].component;

  return (
    <SidebarProvider>
      <Sidebar>
        <SidebarHeader>
          <div className="flex items-center gap-2">
            <div className="p-1.5 rounded-lg bg-primary">
              <Bot className="text-primary-foreground size-6" />
            </div>
            <h1 className="text-xl font-semibold">StudyBuddy AI</h1>
          </div>
        </SidebarHeader>
        <SidebarContent>
          <SidebarMenu>
            {(Object.keys(sectionConfig) as Section[]).map((key) => {
              const Icon = sectionConfig[key].icon;
              return (
                <SidebarMenuItem key={key}>
                  <SidebarMenuButton
                    onClick={() => setActiveSection(key)}
                    isActive={activeSection === key}
                    tooltip={{
                      children: sectionConfig[key].title,
                      className: 'bg-background text-foreground',
                    }}
                  >
                    <Icon />
                    <span>{sectionConfig[key].title}</span>
                  </SidebarMenuButton>
                </SidebarMenuItem>
              );
            })}
          </SidebarMenu>
        </SidebarContent>
      </Sidebar>
      <SidebarInset className="max-w-5xl mx-auto p-4 md:p-8">
        <header className="flex items-center gap-4 mb-8">
          <SidebarTrigger className="md:hidden" />
          <h2 className="text-2xl font-bold tracking-tight">
            {sectionConfig[activeSection].title}
          </h2>
        </header>
        <ActiveComponent />
      </SidebarInset>
    </SidebarProvider>
  );
}
