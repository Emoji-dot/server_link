// ServerLink - Main Entry Point

interface Server {
  id: string;
  name: string;
  ipAddress: string;
  provider: 'aws' | 'azure' | 'gcp' | 'digitalocean' | 'bare-metal';
  status: 'online' | 'offline' | 'maintenance';
  region: string;
}

interface Metric {
  serverId: string;
  timestamp: Date;
  cpu: number;
  memory: number;
  disk: number;
  network: number;
}

class ServerLinkPlatform {
  private servers: Server[] = [];
  private metrics: Metric[] = [];

  constructor() {
    console.log('🔗 ServerLink Platform initialized');
  }

  addServer(server: Server): void {
    this.servers.push(server);
    console.log(`Server added: ${server.name} (${server.ipAddress})`);
  }

  recordMetric(metric: Metric): void {
    this.metrics.push(metric);
  }

  getServerStatus(serverId: string): string {
    const server = this.servers.find(s => s.id === serverId);
    return server ? server.status : 'unknown';
  }

  listServers(): Server[] {
    return this.servers;
  }

  getMetrics(serverId: string): Metric[] {
    return this.metrics.filter(m => m.serverId === serverId);
  }
}

// Initialize the platform
const platform = new ServerLinkPlatform();

platform.addServer({
  id: '1',
  name: 'web-server-01',
  ipAddress: '192.168.1.100',
  provider: 'aws',
  status: 'online',
  region: 'us-east-1'
});

platform.addServer({
  id: '2',
  name: 'db-server-01',
  ipAddress: '192.168.1.101',
  provider: 'azure',
  status: 'online',
  region: 'eastus'
});

platform.recordMetric({
  serverId: '1',
  timestamp: new Date(),
  cpu: 45.2,
  memory: 62.8,
  disk: 38.5,
  network: 125.3
});

console.log('Active servers:', platform.listServers().length);
console.log('Server status:', platform.getServerStatus('1'));
