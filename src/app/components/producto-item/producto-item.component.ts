import { Component, Input, ViewChild, ElementRef, AfterViewInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { IonCard, IonItem, IonLabel} from '@ionic/angular';
import { Producto } from '../../models/producto';
import { GestureController, Gesture } from '@ionic/angular';

@Component({
  selector: 'app-producto-item',
  templateUrl: './producto-item.component.html',
  styleUrls: ['./producto-item.component.scss'],
  standalone: true,
  imports: [CommonModule, IonCard, IonItem, IonLabel]
})
export class ProductoItemComponent implements AfterViewInit {
  @Input() producto!: Producto;

  @ViewChild('card', { read: ElementRef }) card!: ElementRef;

  // 3. Inyectamos el GestureController
  constructor(private gestureCtrl: GestureController) { }

  // 4. Este método se ejecuta cuando la vista ya está lista
  ngAfterViewInit() {
    // 5. Creamos el gesto
    const gesture: Gesture = this.gestureCtrl.create({
      el: this.card.nativeElement, // El elemento al que se aplica el gesto
      gestureName: 'swipe-delete',
      threshold: 15, // Mínimo de píxeles para que el gesto empiece
      onMove: ev => {
        // Mueve la tarjeta horizontalmente siguiendo el dedo del usuario
        // Solo permitimos mover hacia la izquierda (valor negativo)
        if (ev.deltaX < 0) {
          this.card.nativeElement.style.transform = `translateX(${ev.deltaX}px)`;
        }
      },
      onEnd: ev => {
        // Al levantar el dedo, decidimos qué hacer
        const swipeThreshold = this.card.nativeElement.offsetWidth * 0.4; // 40% del ancho

        if (Math.abs(ev.deltaX) > swipeThreshold) {
          // Si se ha deslizado lo suficiente, lo movemos fuera de la pantalla
          this.card.nativeElement.style.transform = `translateX(-100%)`;
          console.log(`¡Eliminar producto ${this.producto.id}!`);
          // Aquí iría la lógica para eliminar la tarea de verdad
        } else {
          // Si no, devolvemos la tarjeta a su posición original con una animación
          this.card.nativeElement.style.transition = '.2s ease-out';
          this.card.nativeElement.style.transform = `translateX(0px)`;
        }
      },
    });

    // 6. Activamos el gesto
    gesture.enable(true);
  }
}

