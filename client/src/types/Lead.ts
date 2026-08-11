export interface Lead {
  id?: number;
  firstName: string;
  lastName: string;
  email: string;
  company: string;
  budget: string;
  pipelineValue?: number;
  localStatus?: string;
  hubspotStatus?: string;
}