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
  // crear un computed
  protected readonly tituloMayusculas = computed(() =>
    this.titulo().toUpperCase(),
  );
  protected readonly longitud = computed(() => this.titulo().length);
  // crear una variable tradicional aburrida :C
  protected readonly subtitulo = '¡Hola, mundo!';

  constructor() {
    console.log(this.titulo());
    console.log(this.subtitulo);
    console.log(this.contador());

    effect(() => {
      console.log('El título ha cambiado a: ' + this.titulo());
    });

    effect(() => {
      console.log('Mayusculas cambiaron a:' + this.tituloMayusculas());
    });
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
}
