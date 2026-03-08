import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { AdminLoginComponent } from './admin-login/admin-login.component';
import { AdminsiteComponent } from './adminsite/adminsite.component';
import { DashboardComponent } from './dashboard/dashboard.component';
import { AddProductComponent } from './add-product/add-product.component';
import { AddTeamComponent } from './add-team/add-team.component';
import { TotalOrderComponent } from './total-order/total-order.component';
import { OrderDetailComponent } from './order-detail/order-detail.component';
import { NotiifcationComponent } from './notiifcation/notiifcation.component';
 
import { AdminAboutComponent } from './admin-about/admin-about.component';

const routes: Routes = [
  { path: '', component: AdminLoginComponent }, // default login page
  {
    path: 'site', component: AdminsiteComponent,
    children: [
      { path: '', redirectTo: 'dashboard', pathMatch: 'full' },
      { path: 'dashboard', component: DashboardComponent },
      { path: 'add-product', component: AddProductComponent },
      { path: '', redirectTo: 'dashboard', pathMatch: 'full' },
      { path: 'dashboard', component: DashboardComponent },
      { path: 'add-product', component: AddProductComponent },
      { path: 'add-team', component: AddTeamComponent },
      { path: 'TotalOrder', component: TotalOrderComponent },// /admin/slider
      {
        path: 'order-detail/:id', component: OrderDetailComponent
      },
      { path: 'notification', component: NotiifcationComponent },
      { path: 'About', component: AdminAboutComponent },

      { path: '**', redirectTo: '' } // fallback to login
    ]
  }
];


@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule]
})
export class AdminRoutingModule { }
