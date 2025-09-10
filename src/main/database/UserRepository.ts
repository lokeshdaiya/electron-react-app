import initSqlJs, { Database } from 'sql.js';
import { User, CreateUserRequest, UpdateUserRequest, IUserRepository } from '../../shared/types';
import path from 'path';
import { app } from 'electron';
import fs from 'fs';

export class UserRepository implements IUserRepository {
  private db: Database | null = null;
  private dbPath: string;
  private initialized = false;

  constructor(dbPath?: string) {
    this.dbPath = dbPath || path.join(app.getPath('userData'), 'database.sqlite');
  }

  private async ensureInitialized(): Promise<void> {
    if (this.initialized && this.db) return;

    try {
      console.log('Initializing SQL.js...');
      const SQL = await initSqlJs({
        // Specify the path to the WASM file
        locateFile: (file: string) => {
          if (file.endsWith('.wasm')) {
            return path.join(__dirname, '../sql-wasm.wasm');
          }
          return file;
        }
      });
      console.log('SQL.js initialized successfully');

      // Try to load existing database file
      if (fs.existsSync(this.dbPath)) {
        console.log('Loading existing database from:', this.dbPath);
        const filebuffer = fs.readFileSync(this.dbPath);
        this.db = new SQL.Database(filebuffer);
      } else {
        console.log('Creating new database');
        // Create new database
        this.db = new SQL.Database();
      }

      this.initializeDatabase();
      this.initialized = true;
      console.log('Database initialized successfully');
    } catch (error) {
      console.error('Failed to initialize database:', error);
      throw error;
    }
  }

  private initializeDatabase(): void {
    if (!this.db) throw new Error('Database not initialized');

    const createUsersTable = `
      CREATE TABLE IF NOT EXISTS users (
        id INTEGER PRIMARY KEY AUTOINCREMENT,
        name TEXT NOT NULL,
        email TEXT UNIQUE NOT NULL,
        created_at DATETIME DEFAULT CURRENT_TIMESTAMP,
        updated_at DATETIME DEFAULT CURRENT_TIMESTAMP
      )
    `;

    this.db.run(createUsersTable);
    this.saveDatabase();
  }

  private saveDatabase(): void {
    if (!this.db) return;

    const data = this.db.export();
    const buffer = Buffer.from(data);

    // Ensure directory exists
    const dir = path.dirname(this.dbPath);
    if (!fs.existsSync(dir)) {
      fs.mkdirSync(dir, { recursive: true });
    }

    fs.writeFileSync(this.dbPath, buffer);
  }

  async findAll(): Promise<User[]> {
    await this.ensureInitialized();
    if (!this.db) throw new Error('Database not initialized');

    const stmt = this.db.prepare('SELECT * FROM users ORDER BY created_at DESC');
    const rows: any[] = [];

    while (stmt.step()) {
      rows.push(stmt.getAsObject());
    }
    stmt.free();

    return rows.map(this.mapRowToUser);
  }

  async findById(id: number): Promise<User | null> {
    await this.ensureInitialized();
    if (!this.db) throw new Error('Database not initialized');

    const stmt = this.db.prepare('SELECT * FROM users WHERE id = ?');
    stmt.bind([id]);

    if (stmt.step()) {
      const row = stmt.getAsObject();
      stmt.free();
      return this.mapRowToUser(row);
    }

    stmt.free();
    return null;
  }

  async create(user: CreateUserRequest): Promise<User> {
    await this.ensureInitialized();
    if (!this.db) throw new Error('Database not initialized');

    const stmt = this.db.prepare(`
      INSERT INTO users (name, email)
      VALUES (?, ?)
    `);

    stmt.run([user.name, user.email]);
    const lastInsertId = this.db.exec('SELECT last_insert_rowid() as id')[0].values[0][0] as number;
    stmt.free();

    this.saveDatabase();

    const createdUser = await this.findById(lastInsertId);
    if (!createdUser) {
      throw new Error('Failed to create user');
    }

    return createdUser;
  }

  async update(user: UpdateUserRequest): Promise<User> {
    await this.ensureInitialized();
    if (!this.db) throw new Error('Database not initialized');

    const updates: string[] = [];
    const values: any[] = [];

    if (user.name !== undefined) {
      updates.push('name = ?');
      values.push(user.name);
    }

    if (user.email !== undefined) {
      updates.push('email = ?');
      values.push(user.email);
    }

    updates.push('updated_at = CURRENT_TIMESTAMP');
    values.push(user.id);

    const stmt = this.db.prepare(`
      UPDATE users
      SET ${updates.join(', ')}
      WHERE id = ?
    `);

    stmt.run(values);
    stmt.free();

    this.saveDatabase();

    const updatedUser = await this.findById(user.id);
    if (!updatedUser) {
      throw new Error('User not found');
    }
    
    return updatedUser;
  }

  async delete(id: number): Promise<boolean> {
    await this.ensureInitialized();
    if (!this.db) throw new Error('Database not initialized');

    const stmt = this.db.prepare('DELETE FROM users WHERE id = ?');
    stmt.run([id]);
    const changes = this.db.getRowsModified();
    stmt.free();

    this.saveDatabase();

    return changes > 0;
  }

  close(): void {
    if (this.db) {
      this.saveDatabase();
      this.db.close();
      this.db = null;
      this.initialized = false;
    }
  }

  private mapRowToUser(row: any): User {
    return {
      id: row.id,
      name: row.name,
      email: row.email,
      createdAt: row.created_at,
      updatedAt: row.updated_at,
    };
  }
}
