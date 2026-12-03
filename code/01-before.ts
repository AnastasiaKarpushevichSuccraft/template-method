import { users, User } from './data';

class CsvReportExporter {
  public export(list: User[]): string {
    const active = list.filter(user => user.isActive);

    const header = 'id,name,email\n';
    const body = active.map(u => `${u.id},${u.name},${u.email}`).join('\n');
    const content = header + body;

    console.log(`Saved report.csv (rows: ${active.length})`);

    return content;
  }
}

class JsonReportExporter {
  public export(list: User[]): string {
    const content = JSON.stringify(list, null, 2);

    console.log(`saved json report`);

    return content;
  }
}

console.log('--- CSV ---');
console.log(new CsvReportExporter().export(users));

console.log('\n--- JSON ---');
console.log(new JsonReportExporter().export(users));
