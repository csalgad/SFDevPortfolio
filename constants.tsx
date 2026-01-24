
import { Project } from './types';

export const PROJECTS: Project[] = [
  {
    id: 'lwc-dashboard',
    title: 'Advanced Analytics Dashboard (LWC)',
    category: 'Frontend Development',
    description: 'A high-performance Lightning Web Component suite designed for real-time CRM data visualization. Built with a focus on reusability and the Lightning Data Service (LDS) for optimized performance.',
    features: [
      'Reactive data binding using @wire and Track decorators',
      'Dynamic chart integration using Chart.js inside LWC',
      'Custom Lightning Message Service (LMS) for cross-component communication',
      'Accessibility compliant UI following Salesforce Lightning Design System (SLDS)'
    ],
    technologies: ['Lightning Web Components', 'JavaScript (ES6+)', 'SLDS', 'Chart.js', 'Jest (Testing)'],
    githubUrl: 'https://github.com/example/lwc-analytics-dashboard',
    image: 'https://picsum.photos/seed/lwc/800/450'
  },
  {
    id: 'apex-enterprise',
    title: 'Enterprise Financial Engine (Apex Patterns)',
    category: 'Backend Architecture',
    description: 'Implementation of the Apex Enterprise Patterns (fflib) to manage complex financial calculations and multi-object transaction logic. Ensures scalability, testability, and separation of concerns.',
    features: [
      'Service Layer for high-level business logic orchestration',
      'Domain Layer for robust object-specific validation and logic',
      'Selector Layer for centralized, performant SOQL queries',
      'Trigger Handler framework minimizing logic in triggers'
    ],
    technologies: ['Apex', 'Enterprise Patterns', 'Unit Testing (Mocking)', 'SOQL/SOSL', 'Process Automation'],
    githubUrl: 'https://github.com/example/apex-enterprise-engine',
    image: 'https://picsum.photos/seed/apex/800/450'
  },
  {
    id: 'api-integration',
    title: 'IoT Bridge Integration (REST API)',
    category: 'System Integration',
    description: 'A robust outbound integration connecting Salesforce to a self-hosted Node.js middleware for IoT device synchronization. Handles complex authentication and high-volume data payloads.',
    features: [
      'Custom Apex Callout Service with named credentials',
      'OAuth 2.0 JWT Bearer flow for secure authentication',
      'Async processing using Queueable Apex for scalability',
      'Comprehensive error handling and transaction logging system'
    ],
    technologies: ['Apex Callouts', 'Node.js', 'RESTful APIs', 'OAuth 2.0', 'JSON Parsing'],
    githubUrl: 'https://github.com/example/iot-bridge-integration',
    image: 'https://picsum.photos/seed/integration/800/450'
  }
];

export const SKILLS = [
  'Apex (Asynchronous, Batch, Queueable)',
  'LWC & Aura Components',
  'Salesforce Flow & Automation',
  'Integration (REST, SOAP, CDC)',
  'Sales & Service Cloud',
  'Deployment (SFDX, CI/CD)',
  'Experience Cloud',
  'Platform Developer I & II'
];
