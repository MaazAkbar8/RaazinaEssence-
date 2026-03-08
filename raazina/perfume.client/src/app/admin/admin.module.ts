import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule, ReactiveFormsModule } from '@angular/forms';
import { AdminRoutingModule } from './admin-routing.module';

// components
import { DashboardComponent } from './dashboard/dashboard.component';
import { AddProductComponent } from './add-product/add-product.component';
import { SliderComponent } from './slider/slider.component';

// services (optional: you can provide these in root instead)
import { ProductService } from './services/products.service';
import { SliderService } from './services/slider.service';
import { AdminsiteComponent } from './adminsite/adminsite.component';
import { RouterModule } from '@angular/router';

import { AddTeamComponent } from './add-team/add-team.component';
import { TotalOrderComponent } from './total-order/total-order.component';
import { OrderDetailComponent } from './order-detail/order-detail.component';
import { NotiifcationComponent } from './notiifcation/notiifcation.component';
import { AdminLoginComponent } from './admin-login/admin-login.component';
import { AdminAboutComponent } from './admin-about/admin-about.component';

@NgModule({
  declarations: [
    AdminsiteComponent,
    DashboardComponent,
    AddProductComponent,
    SliderComponent,
    AddTeamComponent,
    TotalOrderComponent,
    OrderDetailComponent,
    NotiifcationComponent,
    AdminLoginComponent,
    AdminAboutComponent
    
    // If you add layout/shared components, declare them here too.
    // AdminLayoutComponent, ProductListComponent, ProductFormComponent, etc.
  ],
  imports: [
    CommonModule,
    FormsModule,
    ReactiveFormsModule,
    AdminRoutingModule,
    RouterModule,
    FormsModule,
  ],
  providers: [
    // You can keep services providedIn: 'root' in the service files.
    // If you want these services scoped to AdminModule only, keep them here.
    ProductService,
    SliderService
  ]
})
export class AdminModule { }
