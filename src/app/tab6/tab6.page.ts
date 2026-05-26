import { Component, OnInit } from '@angular/core';
import { DatabaseService } from '../services/database.service';

@Component({
  selector: 'app-tab6',
  templateUrl: './tab6.page.html',
  styleUrls: ['./tab6.page.scss'],
})
export class Tab6Page implements OnInit {
  Persona: any[] = [];
  newNombre = '';
  newEdad = 0;
  newCiudad = '';

  constructor(private DatabaseService: DatabaseService)
  {
    this.loadPersonas();
  }

  async loadPersonas()
  {
    this.Persona = await this.DatabaseService.get();
  }

  async addPersona()
  {
    if(this.newNombre.trim())
    {
      await this.DatabaseService.add(this.newNombre, this.newEdad, this.newCiudad);
      this.newNombre = '';
      this.newEdad = 0;
      this.newCiudad = '';
      this.loadPersonas();
    }
  }

  async deletePersona(id: number)
  {
    await this.DatabaseService.delete(id);
    this.loadPersonas();
  }

  ngOnInit() {
  }

}
