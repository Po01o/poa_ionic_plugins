import { Injectable } from '@angular/core';
import { Capacitor } from '@capacitor/core';
import { SQLiteDBConnection } from '@capacitor-community/sqlite';

@Injectable({
  providedIn: 'root'
})
export class DatabaseService {
  private db!: SQLiteDBConnection;

  async initDB()
  {
    const platform = Capacitor.getPlatform();
    if(platform === 'ios' || platform === 'android')
    {
      this.db = await new SQLiteDBConnection('RegistroDB', false, 1);

      await this.db.open();
      await this.db.execute(`
        CREATE TABLE IF NOT EXISTS Persona (
        id INTEGER PRIMARY KEY NOT NULL,
        nombre TEXT NOT NULL,
        edad INTEGER NOT NULL,
        ciudad TEXT,
        done INTEGER
        );
      `);
    }
  }
  async add(nombre: string, edad: number, ciudad: string)
  {
    const query = `INSERT INTO Persona (nombre, edad, ciudad, done) VALUES (?, ?, ?, ?)`;
    await this.db.run(query, [nombre, edad, ciudad, 0])
  }

  async get()
  {
    const res = await this.db.query(`SELECT * FROM Persona`);
    return res.values||[];
  }

  async update(id: number, nombre: string, edad: number, ciudad: string, done: number)
  {
    const query = `UPDATE FROM Persona WHERE id = ?`;
    await this.db?.run(query, [nombre, edad, ciudad, done, id]);
  }

  async delete(id: number)
  {
    const query = `DELETE FROM Persona WHERE id = ?`;
    await this.db?.run(query, [id]);
  }

  constructor() { }
}
