#!/usr/bin/env node

import blessed from 'blessed';
import contrib from 'blessed-contrib';
import si from 'systeminformation';
import chalk from 'chalk';

class SysDash {
  constructor() {
    this.screen = blessed.screen({
      smartCSR: true,
      title: 'SysDash - AI-Powered System Monitor'
    });

    this.grid = new contrib.grid({ rows: 12, cols: 12, screen: this.screen });
    this.setupWidgets();
    this.setupKeyBindings();
    this.startMonitoring();
  }

  setupWidgets() {
    // CPU Usage Line Chart
    this.cpuLine = this.grid.set(0, 0, 4, 6, contrib.line, {
      style: { line: 'yellow', text: 'green', baseline: 'black' },
      showNthLabel: 5,
      label: 'CPU Usage (%)',
      showLegend: true,
      legend: { width: 12 }
    });

    // Memory Usage Gauge
    this.memGauge = this.grid.set(0, 6, 2, 3, contrib.gauge, {
      label: 'Memory',
      stroke: 'green',
      fill: 'white'
    });

    // Disk Usage Gauge
    this.diskGauge = this.grid.set(2, 6, 2, 3, contrib.gauge, {
      label: 'Disk',
      stroke: 'cyan',
      fill: 'white'
    });

    // Network Stats Bar
    this.netBar = this.grid.set(0, 9, 4, 3, contrib.bar, {
      label: 'Network I/O (MB/s)',
      barWidth: 4,
      barSpacing: 6,
      xOffset: 0,
      maxHeight: 9
    });

    // Process Table
    this.processTable = this.grid.set(4, 0, 4, 12, contrib.table, {
      keys: true,
      fg: 'white',
      selectedFg: 'white',
      selectedBg: 'blue',
      interactive: false,
      label: 'Top Processes',
      width: '100%',
      height: '100%',
      columnSpacing: 3,
      columnWidth: [8, 30, 10, 10, 10]
    });

    // System Info Log
    this.sysLog = this.grid.set(8, 0, 4, 6, contrib.log, {
      fg: 'green',
      selectedFg: 'green',
      label: 'System Info'
    });

    // AI Insights Box
    this.aiBox = this.grid.set(8, 6, 4, 6, blessed.box, {
      label: '🤖 AI Insights',
      content: 'Analyzing system performance...',
      tags: true,
      border: { type: 'line', fg: 'cyan' },
      style: {
        fg: 'white',
        border: { fg: 'cyan' }
      }
    });

    // Data storage
    this.cpuData = { title: 'CPU', x: [], y: [], style: { line: 'yellow' } };
    this.netRx = 0;
    this.netTx = 0;
  }

  setupKeyBindings() {
    this.screen.key(['escape', 'q', 'C-c'], () => {
      return process.exit(0);
    });

    this.screen.key(['r'], () => {
      this.generateAIInsights();
    });
  }

  async startMonitoring() {
    // Initial system info
    const osInfo = await si.osInfo();
    const cpuInfo = await si.cpu();
    
    this.sysLog.log(chalk.cyan('System: ') + `${osInfo.distro} ${osInfo.release}`);
    this.sysLog.log(chalk.cyan('CPU: ') + `${cpuInfo.manufacturer} ${cpuInfo.brand}`);
    this.sysLog.log(chalk.cyan('Cores: ') + `${cpuInfo.cores} (${cpuInfo.physicalCores} physical)`);
    this.sysLog.log(chalk.yellow('Press R for AI insights, Q to quit'));

    // Update loop
    setInterval(() => this.updateMetrics(), 1000);
    setInterval(() => this.generateAIInsights(), 30000);
    
    this.screen.render();
  }

  async updateMetrics() {
    try {
      // CPU
      const cpuLoad = await si.currentLoad();
      const cpuPercent = cpuLoad.currentLoad.toFixed(1);
      
      this.cpuData.x.push('');
      this.cpuData.y.push(parseFloat(cpuPercent));
      
      if (this.cpuData.x.length > 60) {
        this.cpuData.x.shift();
        this.cpuData.y.shift();
      }
      
      this.cpuLine.setData([this.cpuData]);

      // Memory
      const mem = await si.mem();
      const memPercent = ((mem.used / mem.total) * 100).toFixed(1);
      this.memGauge.setPercent(parseFloat(memPercent));

      // Disk
      const disk = await si.fsSize();
      if (disk.length > 0) {
        const diskPercent = disk[0].use.toFixed(1);
        this.diskGauge.setPercent(parseFloat(diskPercent));
      }

      // Network
      const netStats = await si.networkStats();
      if (netStats.length > 0) {
        const rxMB = (netStats[0].rx_sec / 1024 / 1024).toFixed(2);
        const txMB = (netStats[0].tx_sec / 1024 / 1024).toFixed(2);
        
        this.netBar.setData({
          titles: ['RX', 'TX'],
          data: [parseFloat(rxMB), parseFloat(txMB)]
        });
      }

      // Processes
      const processes = await si.processes();
      const topProcs = processes.list
        .sort((a, b) => b.cpu - a.cpu)
        .slice(0, 10)
        .map(p => [
          p.pid.toString(),
          p.name.substring(0, 28),
          `${p.cpu.toFixed(1)}%`,
          `${(p.mem / 1024 / 1024).toFixed(0)}M`,
          p.state
        ]);

      this.processTable.setData({
        headers: ['PID', 'Name', 'CPU', 'MEM', 'State'],
        data: topProcs
      });

      this.screen.render();
    } catch (error) {
      this.sysLog.log(chalk.red('Error: ') + error.message);
    }
  }

  async generateAIInsights() {
    try {
      const cpuLoad = await si.currentLoad();
      const mem = await si.mem();
      const disk = await si.fsSize();
      const processes = await si.processes();

      const cpuPercent = cpuLoad.currentLoad.toFixed(1);
      const memPercent = ((mem.used / mem.total) * 100).toFixed(1);
      const diskPercent = disk.length > 0 ? disk[0].use.toFixed(1) : 0;
      const topProc = processes.list.sort((a, b) => b.cpu - a.cpu)[0];

      let insights = '{cyan-fg}🤖 AI Analysis{/cyan-fg}\n\n';

      // CPU Analysis
      if (cpuPercent > 80) {
        insights += '{red-fg}⚠ HIGH CPU{/red-fg}: ' + cpuPercent + '%\n';
        insights += `Top process: ${topProc.name} (${topProc.cpu.toFixed(1)}%)\n`;
        insights += 'Recommendation: Check for runaway processes\n\n';
      } else if (cpuPercent > 50) {
        insights += '{yellow-fg}⚡ MODERATE CPU{/yellow-fg}: ' + cpuPercent + '%\n';
        insights += 'System is working hard but stable\n\n';
      } else {
        insights += '{green-fg}✓ CPU HEALTHY{/green-fg}: ' + cpuPercent + '%\n';
        insights += 'Low utilization, good performance\n\n';
      }

      // Memory Analysis
      if (memPercent > 85) {
        insights += '{red-fg}⚠ LOW MEMORY{/red-fg}: ' + memPercent + '% used\n';
        insights += `Free: ${(mem.available / 1024 / 1024 / 1024).toFixed(1)}GB\n`;
        insights += 'Recommendation: Close unused apps or add RAM\n\n';
      } else if (memPercent > 70) {
        insights += '{yellow-fg}⚡ MEMORY PRESSURE{/yellow-fg}: ' + memPercent + '%\n';
        insights += 'Monitor for memory leaks\n\n';
      } else {
        insights += '{green-fg}✓ MEMORY OK{/green-fg}: ' + memPercent + '% used\n';
        insights += `Available: ${(mem.available / 1024 / 1024 / 1024).toFixed(1)}GB\n\n`;
      }

      // Disk Analysis
      if (diskPercent > 90) {
        insights += '{red-fg}⚠ DISK FULL{/red-fg}: ' + diskPercent + '%\n';
        insights += 'Critical: Clean up space immediately\n\n';
      } else if (diskPercent > 75) {
        insights += '{yellow-fg}⚡ DISK FILLING{/yellow-fg}: ' + diskPercent + '%\n';
        insights += 'Consider cleanup soon\n\n';
      } else {
        insights += '{green-fg}✓ DISK HEALTHY{/green-fg}: ' + diskPercent + '% used\n\n';
      }

      // Overall health score
      const healthScore = (
        (100 - parseFloat(cpuPercent)) * 0.3 +
        (100 - parseFloat(memPercent)) * 0.4 +
        (100 - parseFloat(diskPercent)) * 0.3
      ).toFixed(0);

      insights += `{cyan-fg}Overall Health Score: ${healthScore}/100{/cyan-fg}\n`;
      insights += '{gray-fg}Press R to refresh • Q to quit{/gray-fg}';

      this.aiBox.setContent(insights);
      this.screen.render();
    } catch (error) {
      this.aiBox.setContent('{red-fg}AI analysis error{/red-fg}');
    }
  }
}

// Start the dashboard
console.log(chalk.cyan.bold('🚀 Starting SysDash...'));
new SysDash();
