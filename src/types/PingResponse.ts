export default interface PingResponse {
  status: string;
  timestamp: string;
  uptimeSeconds: number;
  version: string;
  projectName: string;
  details: Record<string, any>;
}
