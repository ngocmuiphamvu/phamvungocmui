/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

export interface Project {
  id: string;
  title: string;
  description: string;
  longDescription?: string;
  tags: string[];
  category: 'frontend' | 'backend' | 'ai' | 'fullstack';
  link?: string;
  github?: string;
  image: string;
  stats?: {
    stars?: number;
    forks?: number;
    views?: string;
  };
}

export interface Skill {
  name: string;
  level: number; // 0-100 percentage
  category: 'frontend' | 'backend' | 'devops' | 'ai';
  iconName: string;
}

export interface Experience {
  id: string;
  role: string;
  company: string;
  duration: string;
  description: string;
  bulletPoints: string[];
}

export interface Message {
  id: string;
  sender: 'user' | 'bot';
  text: string;
  timestamp: Date;
}

export interface ContactFormData {
  name: string;
  email: string;
  subject: string;
  message: string;
}
