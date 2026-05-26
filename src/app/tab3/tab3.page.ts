import { Component } from '@angular/core';
import { Storage } from '@ionic/storage-angular';

@Component({
  selector: 'app-tab3',
  templateUrl: 'tab3.page.html',
  styleUrls: ['tab3.page.scss']
})
export class Tab3Page {
  Nombre: string | undefined;
  Edad: number | undefined;
  Ciudad: string | undefined;

  constructor(private storage: Storage)
  {
    this.init();
  }

  //Inicializa el almacenamiento
  async init()
  {
    await this.storage.create();
  }

  //Guarda un valor en el almacenamiento
  async save()
  {
    await this.storage.set('nombre', this.Nombre);
    await this.storage.set('edad', this.Edad);
    await this.storage.set('ciudad', this.Ciudad);
  }

  //Recupera un valor del almacenamiento
  async load()
  {
    this.Nombre = await this.storage.get('nombre');
    this.Edad = await this.storage.get('edad');
    this.Ciudad = await this.storage.get('ciudad');
  }
}
