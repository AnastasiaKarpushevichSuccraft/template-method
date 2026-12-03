import { users, User } from './data';

abstract class ReportExporter {
  public export(list: User[]): string {
    const active = this.filterActive(list);
    const header = this.formatHeader();
    const body = this.formatBody(active);

    const content = header + body;
    this.save(content, active.length);

    return content;
  }

  protected abstract readonly extension: string;
  protected abstract formatBody(list: User[]): string;

  protected formatHeader(): string {
    return '';
  }

  private filterActive(list: User[]): User[] {
    return list.filter(user => user.isActive);
  }

  private save(content: string, rows: number): void {
    console.log(
      `Saved report.${this.extension} (rows: ${rows}, chars: ${content.length})`,
    );
  }
}

class CsvReportExporter extends ReportExporter {
  protected readonly extension = 'csv';

  protected override formatHeader(): string {
    return 'id,name,email\n';
  }

  protected formatBody(list: User[]): string {
    return list.map(u => `${u.id},${u.name},${u.email}`).join('\n');
  }
}

class JsonReportExporter extends ReportExporter {
  protected readonly extension = 'json';

  protected formatBody(list: User[]): string {
    return JSON.stringify(list, null, 2);
  }
}

class MarkdownReportExporter extends ReportExporter {
  protected readonly extension = 'md';

  protected override formatHeader(): string {
    return '| id | name | email |\n|---|---|---|\n';
  }

  protected formatBody(list: User[]): string {
    return list.map(u => `| ${u.id} | ${u.name} | ${u.email} |`).join('\n');
  }
}

const exporters: ReportExporter[] = [
  new CsvReportExporter(),
  new JsonReportExporter(),
  new MarkdownReportExporter(),
];

for (const exporter of exporters) {
  console.log(`\n--- ${exporter.constructor.name} ---`);
  console.log(exporter.export(users));
}
