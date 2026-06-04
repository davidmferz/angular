import { Component, computed, effect, signal } from '@angular/core';

@Component({
  selector: 'app-root',
  standalone: true,
  templateUrl: './app.html',
  styleUrl: './app.css',
})
export class App {
  //crear singal
  protected readonly titulo = signal<string>('Mi primera app Angular');
  protected readonly contador = signal<number>(100);
  protected readonly mostrarMensaje = signal<boolean>(false);
  protected readonly modoOscuro = signal<boolean>(false);
  protected readonly frutas = signal<string[]>(['Manzana', 'Plátano', 'Uva']);
  protected readonly numeroTabla = signal<number>(1);
  protected readonly multiplicadores = [1, 2, 3, 4, 5, 6, 7, 8, 9, 10];

  // crear un computed
  protected readonly tituloMayusculas = computed(() =>
    this.titulo().toUpperCase(),
  );
  protected readonly longitud = computed(() => this.titulo().length);
  // crear una variable tradicional aburrida :C
  protected readonly subtitulo = '¡Hola, mundo!';

  constructor() {
    console.log(this.frutas());
  }

  protected cambiarTitulo(): void {
    this.titulo.set('¡Hola, Angular!');
  }

  protected toogleMensaje(): void {
    this.mostrarMensaje.set(!this.mostrarMensaje());
  }

  protected toggleModoOscuro(): void {
    this.modoOscuro.set(!this.modoOscuro());
  }

  protected agregarFruta(): void {
    this.frutas.update((fruta) => [...fruta, 'Fresa']);
  }
}
