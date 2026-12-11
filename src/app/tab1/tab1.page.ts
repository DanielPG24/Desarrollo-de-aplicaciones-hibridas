import { Component, ChangeDetectorRef } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { IonHeader, IonToolbar, IonTitle, IonContent, IonImg } from '@ionic/angular';
import { IonGrid, IonRow, IonCol, IonList, IonItem, IonInput, IonButton, IonButtons, IonIcon } from '@ionic/angular';
import { addIcons } from 'ionicons';
import { settingsOutline } from 'ionicons/icons';
import { RouterLink } from '@angular/router';
import { ToastController, AlertController, ModalController } from '@ionic/angular';
import { IonLabel, IonCheckbox, IonSkeletonText } from '@ionic/angular';
import { DetalleModalComponent } from '../components/detalle-modal/detalle-modal.component';


import { Producto } from '../models/producto';
import { ProductoItemComponent } from
  '../components/producto-item/producto-item.component';

@Component({
  selector: 'app-tab1',
  templateUrl: './tab1.page.html',
  styleUrls: ['./tab1.page.scss'],
  standalone: true,
  imports: [
    CommonModule,
    FormsModule,
    IonHeader,
    IonToolbar,
    IonTitle,
    IonContent,
    ProductoItemComponent,
    IonGrid,
    IonRow,
    IonCol,
    IonList,
    IonItem,
    IonInput,
    IonButton,
    IonButtons,
    IonIcon,
    RouterLink,
    IonButtons,
    IonIcon,
    IonImg,
    IonLabel, 
    IonCheckbox, 
    IonSkeletonText
]
})
export class Tab1Page {
  productos: Producto[] = [
    {
      id: 1,
      nombre: 'Portátil MSI Katana 15 HX',
      descripcion: '15.6", Intel Core i9-14900HX, 32GB de RAM, 1TB SSD y RTX 5060',
      precio: 699,
      imagen: 'https://dam.elcorteingles.es/producto/www-001015215506195-03.jpg'
    },
    {
      id: 2,
      nombre: 'Poco X8 Pro',
      descripcion: 'Con 12GB de RAM y con 512GB de almacenamiento',
      precio: 415,
      imagen: 'https://m.media-amazon.com/images/I/61YY6oXdMFL._AC_UF1000,1000_QL80_.jpg'
    },
    {
      id: 3,
      nombre: 'Auricular Beats Studio Pro Circumaural',
      descripcion: 'Bluetooth 5.3 y Cancelación de Ruido 40h',
      precio: 128,
      imagen: 'https://m.media-amazon.com/images/I/61c8vBJoCmL._AC_UF1000,1000_QL80_.jpg'
    },
    {
      id: 4,
      nombre: 'iPad',
      descripcion: 'Tablet de 10 pulgadas.',
      precio: 449,
      imagen: 'https://supermercado.eroski.es/imagesMarket/MP80463_1_l.webp'
    },
    {
      id: 5,
      nombre: 'Teclado mecánico',
      descripcion: 'Teclado mecánico con switches rojos.',
      precio: 49,
      imagen: 'https://thumb.pccomponentes.com/w-44-44/articles/1046/10467407/1110-logitech-g413-tkl-se-teclado-gaming-mecanico-retroiluminado-caracteristicas.jpg'
    },
    {
      id: 6,
      nombre: 'JBL Charge 6',
      descripcion: 'Altavoz inalámbrico',
      precio: 148,
      imagen: 'https://www.jbl.es/dw/image/v2/BFND_PRD/on/demandware.static/-/Sites-masterCatalog_Harman/default/dwf730bf50/LS_JBL_CHARGE_6_BLACK_HERO_071_x1.png?sw=680&sh=680'
    },
    {
      id: 7,
      nombre: 'Nintendo Switch 2',
      descripcion: 'Consola de videojuegos',
      precio: 399,
      imagen: 'https://media.ldlc.com/r1600/ld/products/00/06/23/48/LD0006234829.jpg'
    }
    
  ];

  // Nueva propiedad: un objeto Producto para enlazar con el formulario
  public nuevoProducto: Producto = {
    id: 0, // Daremos un ID real al añadirla
    nombre: '', // Enlazaremos esto al input
    descripcion: '', // Valor por defecto
    precio: 0,
    imagen: ''
  };

  public cargando: boolean = true; // Nueva propiedad para controlar el estado

  constructor(
    private toastController: ToastController,
    private alertController: AlertController,
    private modalController: ModalController,
    private cdr: ChangeDetectorRef
  ){
    addIcons({ settingsOutline });

    // Simulamos una carga de datos de 2 segundos
    setTimeout(() => {
      this.productos = [
        { id: 1, nombre: "Portátil MSI Katana 15 HX", descripcion: "15.6\", Intel Core i9-14900HX, 32GB de RAM, 1TB SSD y RTX 5060", precio: 699, imagen: "https://dam.elcorteingles.es/producto/www-001015215506195-03.jpg" },
        { id: 2, nombre: "Poco X8 Pro", descripcion: "Con 12GB de RAM y con 512GB de almacenamiento", precio: 415, imagen: "https://m.media-amazon.com/images/I/61YY6oXdMFL._AC_UF1000,1000_QL80_.jpg" },
        { id: 3, nombre: "Auricular Beats Studio Pro Circumaural", descripcion: "Bluetooth 5.3 y Cancelación de Ruido 40h", precio: 128, imagen: "https://m.media-amazon.com/images/I/61c8vBJoCmL._AC_UF1000,1000_QL80_.jpg" },
        { id: 4, nombre: "iPad", descripcion: "Tablet de 10 pulgadas.", precio: 449, imagen: "https://supermercado.eroski.es/imagesMarket/MP80463_1_l.webp" },
        { id: 5, nombre: "Teclado mecánico", descripcion: "Teclado mecánico con switches rojos.", precio: 49, imagen: "https://thumb.pccomponentes.com/w-44-44/articles/1046/10467407/1110-logitech-g413-tkl-se-teclado-gaming-mecanico-retroiluminado-caracteristicas.jpg" },
        { id: 6, nombre: "JBL Charge 6", descripcion: "Altavoz inalámbrico", precio: 148, imagen: "https://www.jbl.es/dw/image/v2/BFND_PRD/on/demandware.static/-/Sites-masterCatalog_Harman/default/dwf730bf50/LS_JBL_CHARGE_6_BLACK_HERO_071_x1.png?sw=680&sh=680" },
        { id: 7, nombre: 'Nintendo Switch 2', descripcion: 'Consola de videojuegos', precio: 399, imagen: 'https://media.ldlc.com/r1600/ld/products/00/06/23/48/LD0006234829.jpg '}
      ];
      this.cargando = false; // Cambiamos el estado a "cargado"
      this.cdr.detectChanges();
    }, 2000);
  }

  // Método modificado para añadir la tarea desde el objeto
  agregarProducto() {
    // Verificamos que el título no esté vacío
    if (this.nuevoProducto.nombre.trim().length === 0) {
      return; // No hacemos nada si está vacío
    }
    if (this.nuevoProducto.descripcion.trim().length === 0) {
      return; // No hacemos nada si está vacío
    }
    if (this.nuevoProducto.precio.toString().trim().length === 0) {
      return; // No hacemos nada si está vacío
    }
    if (this.nuevoProducto.imagen.trim().length === 0) {
      return; // No hacemos nada si está vacío
    }

    // Creamos una copia del objeto para añadir a la lista
    // Le asignamos un ID único y usamos el título del formulario
    const productoParaAnadir: Producto = {
      ...this.nuevoProducto, // Copia las propiedades existentes (titulo, completada)
      id: Date.now()     // Asigna un nuevo ID
    };

    // Añadimos la nueva tarea al principio del array
    this.productos.unshift(productoParaAnadir);

    // Reseteamos el objeto del formulario para la siguiente tarea
    this.nuevoProducto = { id: 0, nombre: "",descripcion: '', precio: 0, imagen: ''};

  }

   async mostrarToast() {
    const toast = await this.toastController.create({
      message: 'Producto añadido correctamente.',
      duration: 2000, // Se cierra solo a los 2 segundos
      position: 'bottom', // 'top', 'middle', 'bottom'
      color: 'success',   // Color del tema (opcional)
      buttons: ['OK']     // Botón de cierre opcional
    });
    await toast.present();
  }

  // Alerta informativa simple
    async mostrarAlertaSimple() {
      const alert = await this.alertController.create({
        header: 'Información',
        subHeader: 'Mensaje importante',
        message: 'Para su funcionamiento debe activar el modo claro del sistema.',
        buttons: ['Entendido']
      });
      await alert.present();
    }
  
    // Alerta de confirmación con lógica
    async mostrarAlertaConfirmacion() {
      const alert = await this.alertController.create({
        header: '¿Estás seguro?',
        message: 'Esta acción no se puede deshacer.',
        buttons: [
          {
            text: 'Cancelar',
            role: 'cancel', // Cierra la alerta sin más
            handler: () => { console.log('Cancelado'); }
          },
          {
            text: 'Eliminar',
            role: 'confirm',
            handler: () => { 
              console.log('Confirmado: Elemento eliminado');
              // Aquí llamaríamos a la lógica de borrado
            }
          }
        ]
      });
      await alert.present();
    }
  
     async abrirModal() {
      const modal = await this.modalController.create({
        component: DetalleModalComponent,
        // Pasamos datos al modal
        componentProps: {
          mensaje: 'Este mensaje viene de la Home'
        }
      });
  
      await modal.present();
  
      // Esperamos a que se cierre para leer la respuesta
      const { data, role } = await modal.onDidDismiss();
  
      if (role === 'confirm') {
        console.log('Modal cerrado. Datos recibidos:', data);
      }
    }
  
}